# ZionSpeaks: faith-based films, learning and community

ZionSpeaks is a web and Android platform where people watch faith-based films and teachings, share short videos and posts, take courses and connect with each other.

**[Open ZionSpeaks](https://www.zionspeaks.co)** · **[Get it on Google Play](https://play.google.com/store/apps/details?id=co.zionspeaks.mobile)**

I'm [Chiemerie Williams](https://www.zionspeaks.co/Portfolio/), co-founder and full-stack developer at ZionSpeaks Enterprises.

> ZionSpeaks is a commercial product, so its full source code is private. This repository explains how it works and includes selected code from the project, with tests you can run.

## Screens

| Home | Library | Visions |
|---|---|---|
| <img src="screenshots/home.jpg" width="240" alt="ZionSpeaks home with a featured film and rows of titles"> | <img src="screenshots/library.jpg" width="240" alt="Library with links to Visions, Kids, TLT, Audio Books and Business Suite"> | <img src="screenshots/visions.jpg" width="240" alt="Visions, a place for filmmakers to share film ideas"> |

| Academy | Business Suite | Profile |
|---|---|---|
| <img src="screenshots/academy.jpg" width="240" alt="Academy page introducing programming courses"> | <img src="screenshots/business.jpg" width="240" alt="Business Suite with web development and company services"> | <img src="screenshots/profile.jpg" width="240" alt="Guest profile with a button to sign in or create an account"> |

Film artwork is blurred because it belongs to the film owners.

## What it does

- **Watch:** films, series, kids' titles and teachings, arranged in rows and genre pages.
- **Share:** short videos, posts, comments, ratings and group chat.
- **Learn:** Academy courses with subscriptions and student accounts.
- **Create:** Visions, where filmmakers submit ideas for review.
- **Manage:** admin tools for content, users, courses and analytics.

## Built with

| Area | Technology |
|---|---|
| Android app | TypeScript, React Native, Expo, TanStack Query |
| Website | HTML, CSS, JavaScript |
| API | Node.js, Express |
| Database | MongoDB with Mongoose |
| Video and files | Cloudflare Stream and R2 |
| Subscriptions | Stripe on the web, RevenueCat on Android |
| Hosting | Linux VPS, Nginx, PM2 |

## Problems worth solving

- **One country, many spellings.** "UK", "GBR" and "England" should count as one place in analytics. [See the code](samples/country-normalization.js)
- **A page of films shouldn't need a request per film.** View and like counts for up to 600 tiles load together. [See the code](samples/batch-counters.js)
- **People type Bible references loosely.** The book and chapter are checked before anything is requested. [See the code](samples/bible-reference.js)

The code comes from the project, lightly adapted so each piece runs on its own.

[Read how the system fits together](docs/ARCHITECTURE.md)

## Run the samples

You need Node.js 20 or newer.

```
npm install
npm test
```

## Rights

© 2026 ZionSpeaks Enterprises Limited. All rights reserved. You're welcome to read and run this code to evaluate my work. Please ask before reusing it.
