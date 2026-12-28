# StockHub API

Inventory management REST API built with Spring Boot.

## Stack

- Java 21, Spring Boot 3.3 (Web, Security, Data JPA, Validation)
- PostgreSQL + Flyway for migrations
- JWT authentication (jjwt)
- springdoc-openapi for Swagger UI

## Project structure

```
src/main/java/com/stockhub/
├── StockHubApplication.java   # entry point
├── config/                    # security, CORS and OpenAPI configuration
├── security/                  # JWT generation/validation and auth filter
├── common/                    # shared exceptions, API response envelopes, validation
└── modules/                   # business modules: auth, users, products,
                                # categories, suppliers, inventory, movements, reports
```

## Running locally

```bash
docker compose up -d db
mvn spring-boot:run
```

Or run everything (API + Postgres) in Docker:

```bash
docker compose up --build
```

The API listens on `http://localhost:8080`. Swagger UI is available at
`http://localhost:8080/swagger-ui.html`.

## Default admin user

The `V2__seed_admin_user.sql` migration creates a default admin so you have
a way in before any other user exists:

- email: `admin@stockhub.com`
- password: `admin123`

Change this password after first login; don't rely on it past local/dev use.

## Configuration

Settings are read from environment variables (see `application.yml` for
defaults): `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`,
`JWT_SECRET`, `JWT_EXPIRATION_MS`, `CORS_ALLOWED_ORIGINS`, `SERVER_PORT`.

## Tests

```bash
mvn test
```
