# Northwind WMS

The warehouse app behind SumCode's demo workspace: a made-up distribution
centre, Riverside DC, run by a made-up company, Northwind Logistics. Four
pages: Dashboard, Inventory, Orders and Receiving.

- **Pages** are built and documented in SumCode and published into `site/`.
- **Receiving** posts each inbound shipment to a Netlify Function,
  `netlify/functions/receive.js`, which checks it, gives it a receipt number
  and tells the receiving channel in Slack.
- **Hosting** is Netlify, which builds this repository on every push to `main`.

All stock, orders, suppliers and customers are invented. Do not put anything
private in this repository.
