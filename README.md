# My Project

Multi-module Maven application with a Spring Boot backend (WAR) and an Angular frontend.

## Architecture

```
my-project/
├── pom.xml                  # Parent Maven project
├── backend/                 # Spring Boot REST API (deployable WAR)
├── frontend/                # Angular application
├── mvnw / mvnw.cmd          # Maven Wrapper
└── README.md
```

| Mode | Backend | Frontend |
|------|---------|----------|
| **Development** | `mvn spring-boot:run` in `backend/` | `ng serve` in `frontend/` |
| **Production** | Single WAR serves `/` (Angular) and `/api/**` (REST) | Built and embedded automatically |

## Prerequisites

### Development

- Java 21
- Maven 3.9+ (or use the included Maven Wrapper)
- Node.js 22+ and npm (for local Angular development only)

### Production build

- Java 21
- Maven 3.9+ (or Maven Wrapper)

Node.js is **not** required on the deployment server. The `production` profile downloads Node/npm automatically via `frontend-maven-plugin`.

## Development Mode

The default `dev` profile does **not** build Angular. Run both applications separately.

### 1. Start the backend

```bash
cd backend
../mvnw spring-boot:run
```

Or from the project root:

```bash
./mvnw spring-boot:run -pl backend
```

The API is available at `http://localhost:8080/api/version`.

### 2. Start the frontend

```bash
cd frontend
npm install
ng serve
```

The Angular dev server runs at `http://localhost:4200` and proxies API calls to the backend via `proxy.conf.json`. No CORS configuration is needed.

### API response example

```json
{
  "version": "1.0.0",
  "build": "2026.07.05-001"
}
```

- **version** comes from the Maven project version (`pom.xml`)
- **build** is generated at build time (`yyyy.MM.dd-001`)

## Production Mode

Build the full application (Angular + backend WAR) with:

```bash
./mvnw clean package -Pproduction
```

This will:

1. Install frontend dependencies (`npm ci`)
2. Build the Angular app with production optimizations
3. Copy assets to `backend/target/classes/static/`
4. Package everything into `backend/target/backend.war`

### Run the WAR

```bash
java -jar backend/target/backend.war
```

Open `http://localhost:8080/` for the Angular UI and `http://localhost:8080/api/version` for the REST API.

## Maven Profiles

| Profile | Default | Description |
|---------|---------|-------------|
| `dev` | Yes | Backend only; frontend runs separately via `ng serve` |
| `production` | No | Builds Angular, embeds static assets, packages WAR |

## Project Structure

### Backend (`backend/`)

```
src/main/java/com/myproject/
├── Application.java
├── controller/VersionController.java
├── service/VersionService.java
├── dto/VersionDto.java
└── configuration/WebConfiguration.java
```

### Frontend (`frontend/`)

```
src/app/
├── pages/home/           # Main page (PrimeNG Card)
├── services/version.service.ts
├── models/version.ts
└── environments/         # API URL configuration
```

## Technology Stack

| Layer | Technologies |
|-------|-------------|
| Backend | Java 21, Spring Boot 3.4, Maven, WAR packaging |
| Frontend | Angular 19, PrimeNG, PrimeFlex, HttpClient, RxJS |
| Build | frontend-maven-plugin, maven-resources-plugin, spring-boot-maven-plugin |

## Cross-Platform Notes

All build steps use Maven plugins (no shell scripts). The project builds on Windows, Linux, and macOS.

## Maven Configuration

The project includes `.mvn/settings.xml` and `.mvn/maven.config` so builds resolve dependencies from Maven Central. This avoids issues when a global `settings.xml` points to an unavailable corporate repository mirror.

The frontend includes a `.npmrc` that sets the npm registry to `https://registry.npmjs.org/` for reproducible `npm ci` during production builds.
