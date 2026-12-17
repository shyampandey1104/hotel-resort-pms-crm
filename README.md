    # StayFlow Hotel, Resort & Banquet PMS + CRM

    > Full-Stack Hospitality Management Suite — Room Rack, Reservations, Folio Billing & Banquet Events

    ![Stack](https://img.shields.io/badge/Stack-React%20%2B%20Node.js%20%2B%20Express-0f172a?style=flat-square)
    ![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Tailwind%20CSS-2563eb?style=flat-square)
    ![License](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)

    ## Architecture Overview

    ```mermaid
    flowchart LR
        UI["React 18 + Vite + Tailwind Dashboard"] -->|REST JSON| API["Node.js + Express Backend"]
        API --> DB["Persistent Database / Seed Engine"]
        API --> DOCKER[Docker Compose Deployment]
    ```

    ## Core Modules Included

    - **Guest Reservations** (`/api/reservations`): Manage Reservation records with real-time search, creation modal, status workflows, and deletion.
- **Live Room Rack** (`/api/rooms`): Manage Room records with real-time search, creation modal, status workflows, and deletion.
- **Banquet & Event CRM** (`/api/banquets`): Manage Banquet Event records with real-time search, creation modal, status workflows, and deletion.
- **Housekeeping Tasks** (`/api/housekeeping`): Manage Housekeeping Task records with real-time search, creation modal, status workflows, and deletion.

    ## REST API Reference

    | Methods | Endpoint | Description |
    | --- | --- | --- |
    | `GET` | `/health` | Service health check |
    | `GET` | `/api/dashboard` | Real-time KPI & record count summary |
    | `GET / POST / DELETE` | `/api/reservations` | Full CRUD for Guest Reservations |
| `GET / POST / DELETE` | `/api/rooms` | Full CRUD for Live Room Rack |
| `GET / POST / DELETE` | `/api/banquets` | Full CRUD for Banquet & Event CRM |
| `GET / POST / DELETE` | `/api/housekeeping` | Full CRUD for Housekeeping Tasks |

    ## Quick Start

    ### 1. Run Backend API
    ```bash
    cd backend && npm install && npm run dev
    ```

    ### 2. Run React Frontend
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

    ### 3. Run with Docker Compose
    ```bash
    docker compose up --build
    ```

    ## Project Structure

    ```text
    hotel-resort-pms-crm/
    ├── backend/          # Node.js + Express REST API, models, seed data & tests
    ├── frontend/         # React 18 + Vite + Tailwind CSS + Recharts Dashboard

    ├── docker-compose.yml
    └── README.md
    ```

    ## Author

    Built by **Shyamkumar Pandey** ([@shyampandey1104](https://github.com/shyampandey1104)).
