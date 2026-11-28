// POST /.netlify/functions/receive
// Takes an inbound shipment from the Receiving page, checks it, gives it a
// receipt number and tells the receiving channel in Slack. Short, over and
// damaged lines are called out so the shift lead can act before put-away.
import { IncomingWebhook } from '@slack/webhook';

const PO = /^PO-\d{5}$/;
const SKU = /^NW-\d{5}$/;

function check(shipment) {
  if (!shipment || typeof shipment !== 'object') return 'The shipment could not be read.';
  if (!PO.test(shipment.po || '')) return 'The PO number must look like PO-30422.';
  if (!shipment.supplier) return 'A supplier is required.';
  if (!Number.isInteger(shipment.dock) || shipment.dock < 1 || shipment.dock > 8) return 'The dock door must be 1 to 8.';
  if (!Array.isArray(shipment.lines) || shipment.lines.length === 0) return 'At least one line is required.';
  for (const line of shipment.lines) {
    if (!SKU.test(line.sku || '')) return `${line.sku || 'A line'} is not a Northwind SKU.`;
    if (!(line.received >= 0) || !(line.expected >= 0)) return `${line.sku} needs expected and received quantities.`;
  }
  return null;
}

export default async (req) => {
  if (req.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });

  const shipment = await req.json().catch(() => null);
  const problem = check(shipment);
  if (problem) return Response.json({ error: problem }, { status: 400 });

  const receipt = 'RCV-' + Date.now().toString().slice(-6);
  const off = shipment.lines.filter((l) => l.received !== l.expected);

  let notified = false;
  if (process.env.SLACK_RECEIVING_WEBHOOK_URL) {
    const webhook = new IncomingWebhook(process.env.SLACK_RECEIVING_WEBHOOK_URL);
    const flags = off.map((l) => `${l.sku}: expected ${l.expected}, received ${l.received}`);
    if (shipment.damaged) flags.push('Damage found at the dock');
    try {
      await webhook.send({ text: `${receipt} · ${shipment.po} from ${shipment.supplier} at Dock ${shipment.dock}` + (flags.length ? '\n' + flags.join('\n') : '\nAll lines match the purchase order.') });
      notified = true;
    } catch (err) {
      console.error('Slack notification failed:', err.message);
    }
  }

  return Response.json({ receipt, discrepancies: off.length, damaged: !!shipment.damaged, notified });
};
