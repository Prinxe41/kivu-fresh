# Architecture overview

Kivu Fresh uses a modular MVC monolith: Express routes map HTTP requests to controllers, controllers coordinate MySQL models and domain services, and EJS views render responsive pages. MySQL stores users, catches, listings, orders, payments, storage data, QR references and notifications.

## Modules and adapters
- Authentication: session-based login, bcrypt password hashing, role middleware.
- Marketplace/orders: transactional business records; listing stock is reduced when an order is created.
- Payment adapter: sandbox implementation isolated in `services/payment` so a provider integration can replace it.
- IoT adapter: `services/iot/simulator` records readings; device API/MQTT ingestion can be added behind the same boundary.
- QR: each catch has a unique public token; only verified records are publicly visible.
- Forecasting: transparent average of verified daily catch totals.
- Notifications: database-backed user notifications.

## Trust boundaries
Public registration cannot create privileged roles. Public traceability excludes contact and account details. Payment simulations are explicitly labelled. Database credentials and session secrets are read from environment variables.
