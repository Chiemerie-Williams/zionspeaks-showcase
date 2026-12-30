# How ZionSpeaks fits together

```mermaid
flowchart LR
  Web[Website] --> API[Node.js and Express API]
  App[Android app] --> API
  API --> DB[(MongoDB)]
  API --> Stream[Cloudflare Stream]
  API --> R2[Cloudflare R2]
  Web --> Stripe[Stripe]
  App --> RC[RevenueCat]
```

## One home page, two platforms

The website's home page is the source for the Android home screen. The API reads its featured title and rows and sends them to the app as data. When the website changes, the app can follow without a new release.

## From upload to screen

1. Short videos are uploaded to Cloudflare Stream, which prepares them for playback.
2. Images and other files are stored in Cloudflare R2.
3. MongoDB keeps the details, ratings, views and comments.

## A filmmaker's idea in Visions

1. A filmmaker writes a draft and submits it.
2. A reviewer approves it, declines it or asks for changes.
3. Only published projects can be found by the public.

## Design choices

| Choice | Reason |
|---|---|
| Counts for a page of films load in one request | Pages with many tiles stay quick |
| Films keep working under older ids | Ratings and views survive when a page is renamed |
| Countries are normalised before counting | The same place is never listed twice |
| Drafts and published versions are kept apart | Edits stay private until they are ready |
