# Bottom-up messaging

A thread is one job and two people. Each send is a row. Every row with that job and that pair is the thread. The steps are Message, Chat, Project, Photos, Finish, Review, Discover. The path keeps `listing=` so the chat stays on the job you opened.

From [Little Works](https://little-works.com). This repo is just that pattern.

Node 22 or newer:

```
npm run demo
```

Alex and Jordan trade two notes on a porch job. A third note is a different job and stays out of the porch thread. The printout is `porch thread: 2 notes`, next step `Project`, and `/message?listing=job-porch`.

`src/thread.ts` builds the rows. `src/cycle.ts` picks the next step. `src/listing.ts` puts the listing on the path. `src/demo.ts` runs it.
