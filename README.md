# System Design Handbook

20 chapters on system design and 8 case studies, with interactive simulations, explanations, review questions and references. Available in English, Russian and Latvian.

[Read the handbook](https://ruslanty.github.io/system-design-handbook/)

## Experiments

- [Caching](https://ruslanty.github.io/system-design-handbook/#/cache): trace cache hits and misses, expire a hot key and compare request coalescing.
- [Capacity Estimation](https://ruslanty.github.io/system-design-handbook/#/capacity): calculate request rates, storage, bandwidth and downtime.
- [Consistent Hashing](https://ruslanty.github.io/system-design-handbook/#/consistent-hashing): add a server and compare how many keys move with each hashing strategy.
- [URL Shortener](https://ruslanty.github.io/system-design-handbook/#/shortener): add caching, application instances and a read replica.
- [Payment System](https://ruslanty.github.io/system-design-handbook/#/payment-system): retry a transfer and inspect the ledger with and without idempotency.

Each lesson states the assumptions used in its simulation. Progress, language and theme settings are stored in the browser.

## Contents

### 20 chapters

Design Framework · Capacity Estimation · Networking · Scaling · Load Balancing · Databases · Caching · Replication · Sharding · Consistent Hashing · Distributed Systems · Message Queues · API Design · Rate Limiting · Real-time Communication · Object Storage & CDN · Fault Tolerance · Architecture Patterns · Security · Observability

### 8 case studies

URL Shortener · Distributed Rate Limiter · Notification Service · File Storage · Messenger · News Feed · Ride-hailing Service · Payment System

Each case follows seven design steps, from requirements and capacity estimates to bottlenecks and scaling.

## Run locally

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Built with Vue, TypeScript and Vite. The production build in `dist/` is hosted on GitHub Pages under `/system-design-handbook/`. The site runs entirely in the browser.

## Feedback

Report errors in lessons, simulations or translations through [GitHub Issues](https://github.com/ruslanty/system-design-handbook/issues).

## License

Code: [MIT](LICENSE). Educational materials: [CC BY 4.0](CONTENT-LICENSE.md).
