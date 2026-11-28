# Lotus Yoga Studio: rules for agents

This is the SumCode demo workspace's repository. The website's pages are
edited in SumCode and published into `site/`. Do not edit `site/` by hand:
the next publish replaces it.

## Before you change anything

- Pages, docs, workflows and dependencies live in SumCode. Change them there
  through the SumCode MCP, then publish.
- The booking back end is `netlify/functions/book.js`. If you change it,
  update the Book page's workflow in SumCode in the same task.
- Use the Lotus Studio Design tokens (`--lotus-*`). No new colours.

## Testing

- Open a pull request into `main`. Never push to `main` directly.
- Check the Book page's form on the Netlify preview before merging.

## Releasing

- Merging into `main` makes Netlify build and publish the site.
- After a release, open the live Book page and send one test booking.
