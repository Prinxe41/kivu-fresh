# API notes

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Database/application health |
| GET | `/api/catches` | Signed-in | Latest catch records |
| POST | `/api/sync/catches` | Fisher | Idempotent client-UUID catch synchronization |
| GET | `/trace/:id` | Public | Verified batch traceability |

Form routes for catches, listings, orders, payments, cooperatives, storage and notifications are implemented in `routes/index.js`. All write endpoints validate required values in their controller before database writes. For a production API, add CSRF protection for browser forms, rate limiting, schema validation and structured audit events to every sensitive operation.
