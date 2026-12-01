# Bottom-up messaging

A message thread is tied to one job. Sending a message creates one row for the sender and one for the other person, and every row that shares that job and those two people is the thread. The thread runs Message, Chat, Project, Photos, Finish, Review, Discover. The message path carries the listing, so the conversation stays on that record.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses the names Alex, Jordan, and Sam and two made-up jobs.

You should see a porch thread of 2 notes, the other job left out, the next step Project, and a path `/message?listing=job-porch`.

## Files

- `src/thread.ts` — send a row, then collect the rows for one job and one pair.
- `src/cycle.ts` — the next step that is not done yet.
- `src/listing.ts` — the message path keeps the listing id.
- `src/demo.ts` — runs that pass.
