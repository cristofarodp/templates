# Timesheet Generator

A small full-stack application that takes a **YAML timesheet definition**, validates it against a **JSON Schema**, and generates an **Excel (.xlsx) timesheet**.

The project is implemented as a **Spring Boot backend** with an embedded **React + Vite frontend**, built and packaged together via Maven, and **automatically deployed to AWS via GitHub Actions**.

---

## 🌐 Live Application

The application is publicly available at:

👉 **https://timesheet-generator.cristofaro.io**

The deployed instance runs on an **AWS EC2** machine and is continuously updated via CI/CD on every change to the main branch.

---

## Overview

**Flow**

```
YAML (user input)
   ↓
Frontend (Monaco Editor)
   ↓  POST application/yaml
Spring Boot backend
   ↓
Excel (.xlsx) generation
   ↓
File download
```

**Key goals**

- Human-friendly timesheet definition (YAML)
- Strong schema validation (shared mental model between frontend and backend)
- One-click Excel generation
- Single deployable artifact (backend + frontend bundled)
- Automated, repeatable deployment

---

## Project Structure

```
.
├── pom.xml
├── src
│   ├── main
│   │   ├── java
│   │   │   └── ... Spring Boot application
│   │   ├── resources
│   │   │   └── application.yml
│   │   └── app
│   │       ├── package.json
│   │       ├── yarn.lock
│   │       ├── vite.config.ts
│   │       └── src
│   │           ├── main.tsx
│   │           ├── App.css
│   │           ├── sample.yaml
│   │           └── ...
```

---

## Backend (Spring Boot)

### Responsibilities

- Accept YAML input via HTTP
- Parse and validate the YAML structure
- Transform the domain model into an Excel workbook
- Return the generated `.xlsx` file as a download

### API

#### `POST /generate`

- **Content-Type:** `application/yaml`
- **Body:** raw YAML document
- **Response:** `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`

---

## Frontend (React + Vite)

### Tech Stack

- React + TypeScript
- Vite
- @monaco-editor/react
- monaco-yaml
- AJV
- Yarn

### Features

- YAML syntax highlighting
- Schema-based validation
- Error list with JSON-pointer paths
- Automatic dark/light mode (system preference)

---

## JSON Schema

The YAML document is validated against a JSON Schema defining:

- Employee information
- Time period (month / year)
- Default workday entry
- Exception entries (single days and ranges)

The same schema is used both client-side and server-side.

---

## CI / CD & Deployment

- GitHub Actions handles build and deployment
- Frontend and backend are built together
- Deployed automatically to **AWS EC2**
- Public URL updated on each successful pipeline run

---

## Development

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- Yarn

### Frontend

```bash
cd src/main/app
yarn install
yarn dev
```

### Backend

```bash
mvn spring-boot:run
```

### Full Build

```bash
mvn clean package
```

---

## Git Notes

**Do not commit**

- node_modules/
- dist/
- .env
- IDE files

**Commit**

- source code
- schemas
- sample YAML
- GitHub Actions workflows

---

## License

Private project (for now).
