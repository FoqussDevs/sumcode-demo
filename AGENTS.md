# Northwind WMS: rules for agents

This is the SumCode demo workspace's repository. The app's pages are edited
in SumCode and published into `site/`. Do not edit `site/` by hand: the next
publish replaces it.

## Before you change anything

- Pages, docs, workflows and dependencies live in SumCode. Change them there
  through the SumCode MCP, then publish.
- The receiving back end is `netlify/functions/receive.js`. If you change it,
  update the Receiving page's workflow in SumCode in the same task.
- Use the Northwind Logistics Design tokens (`--nw-*`). No new colours, no
  monospace, Title Case for labels and buttons.
- Keys are read from Netlify by name (`SLACK_RECEIVING_WEBHOOK_URL`). Never
  write a key's value into code, docs or a commit.

## Testing

- Open a pull request into `main`. Never push to `main` directly.
- On the Netlify preview, log one shipment on the Receiving page and check
  that a receipt number comes back.

## Releasing

- Merging into `main` makes Netlify build and publish the app.
- After a release, open the live Receiving page and log one test shipment.
