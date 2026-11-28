### Overview

**FURNOVA** combines a RESTful customer API with an editorial, Scandinavian-inspired **Administrative Console** (`SSR` via EJS). Designed for bespoke furniture showrooms, the admin panel enables store managers to inspect 3D furniture models in real time, curate product catalogs, track inventory levels, and oversee client accounts.

## Key Features

### Administrative Console (`/admin`)

* **Interactive 3D Showroom (`Three.js`):** Real-time WebGL viewport on the dashboard featuring `OrbitControls`, soft studio lighting, interactive upholstery color swatches (*Ivory*, *Terracotta*, *Sage*), and showroom KPIs.

* **Furniture Catalog Management (`/admin/product/all`):**

  * Create, inspect, and update furniture items with multi-image uploads (up to 5 studio angles per piece).

  * Manage pricing, dimensions/volume, remaining stock counts, and lifecycle status (`PAUSE`, `PROCESS`, `DELETE`).

  * Live search filtering across catalog collections.

* **Customer Directory (`/admin/user/all`):** Monitor registered clients, search by name or phone number, and toggle account status (`ACTIVE`, `BLOCKED`, `DELETED`).

* **Session-Based Authentication:** Secure admin registration (`/admin/signup`) and login (`/admin/login`) backed by `express-session` and `connect-mongodb-session`.

### Customer & Storefront REST API (`/`)

* **Authentication & Profiles:** JWT cookie-based authentication, profile updates, and avatar uploads.

* **Catalog Browsing:** Filtered product queries, detailed item views, and view-count tracking.

* **Order Processing:** Full order creation, status updates, and order history retrieval.

## Tech Stack

| Layer | Technologies | 
| ----- | ----- | 
| **Backend Runtime** | Node.js, Express.js, TypeScript | 
| **Database & ODM** | MongoDB, Mongoose | 
| **Templating & UI** | EJS, Custom CSS Design System (`#F8F7F4` Alabaster & `#C86D51` Terracotta), Three.js | 
| **Auth & Security** | `bcryptjs`, `jsonwebtoken`, `express-session`, `cookie-parser` | 
| **File Uploads** | `multer` with `uuid` naming (`/uploads/products`, `/uploads/customers`) | 

## Project Architecture

```
furnova/
├── src/
│   ├── controllers/        # Route handlers (admin, customer, product, order)
│   ├── libs/
│   │   ├── enums/          # Status, category, and role enumerations
│   │   ├── types/          # TypeScript interfaces & DTOs
│   │   └── utils/          # Multer file uploader configuration
│   ├── models/             # Business logic & Mongoose service layers
│   ├── public/
│   │   ├── css/            # Modular stylesheets
│   │   ├── img/            # Brand icons & fallback assets
│   │   └── js/             # Client-side scripts (Three.js stage, AJAX status updates)
│   ├── schema/             # Mongoose database schemas (Customer, Product, Order, View)
│   ├── views/              # EJS templates (home, products, users, login, signup)
│   ├── app.ts              # Express app configuration & middleware
│   ├── router.ts           # Customer REST API routes
│   ├── router-admin.ts     # Admin SSR & AJAX routes
│   └── server.ts           # Database connection & HTTP server entry point
├── uploads/                # Uploaded product & customer media
├── .env                    # Environment configuration
├── package.json
└── tsconfig.json

```

## Getting Started

### Prerequisites

* **Node.js** (`v18+` recommended)

* **MongoDB** (Local instance or MongoDB Atlas URI)

### 1. Clone & Install Dependencies

```
git clone https://github.com/your-username/furnova.git
cd furnova
npm install

```

### 2. Configure Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```
PORT=3003
MONGO_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/furnova
SESSION_SECRET=your_super_secret_session_key
SECRET_TOKEN=your_jwt_secret_key

```

### 3. Run the Application

```
# Development mode (with hot-reload via nodemon & ts-node)
npm run start:dev

# Production build & start
npm run build
npm run start:prod

```

Once running, access the interfaces at:

* **Admin Panel:** `http://localhost:3003/admin`

* **Customer API:** `http://localhost:3003/`

## API & Admin Route Overview

### Admin Panel Routes (`/admin`)

| Method | Endpoint | Description | 
| ----- | ----- | ----- | 
| `GET` | `/admin` | 3D Showroom Dashboard & Overview | 
| `GET` / `POST` | `/admin/login` | Admin portal authentication | 
| `GET` / `POST` | `/admin/signup` | Register new showroom administrator | 
| `GET` | `/admin/logout` | Destroy admin session | 
| `GET` | `/admin/product/all` | View all furniture items & creation drawer | 
| `POST` | `/admin/product/create` | Upload new furniture piece (up to 5 images) | 
| `POST` | `/admin/product/:id` | Update product status or details | 
| `GET` | `/admin/user/all` | View registered users list | 
| `POST` | `/admin/user/edit` | Update customer account status | 

### Customer REST Routes (`/`)

| Method | Endpoint | Description | 
| ----- | ----- | ----- | 
| `POST` | `/customer/signup` | Register a new customer account | 
| `POST` | `/customer/login` | Customer login (issues JWT cookie) | 
| `GET` | `/customer/detail` | Retrieve authenticated customer profile | 
| `GET` | `/product/all` | Query filtered/paginated furniture catalog | 
| `GET` | `/product/:id` | Retrieve single product details & log view | 
| `POST` | `/order/create` | Submit a new furniture order | 
| `GET` | `/order/all` | List customer order history | 

## License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.
