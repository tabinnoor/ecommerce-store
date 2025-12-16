# Mini Full-Stack E-Commerce Module

A complete e-commerce solution built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
-   **Browse Products**: View a list of products with dynamic loading.
-   **Search & Filter**: Search by keyword and filter by category or price range.
-   **Shopping Cart**: Add items, adjust quantities, and remove items (persisted in LocalStorage).
-   **Checkout**: Simulate a checkout process with stock validation.
-   **Responsive Design**: Mobile-friendly UI.

## Project Structure
-   `ecommerce-backend/`: Node.js + Express API
-   `ecommerce-frontend/`: React 19 + Redux Toolkit UI

## Setup Instructions

### 1. Backend Setup
1.  Navigate to the backend folder:
    ```bash
    cd ecommerce-backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in `ecommerce-backend/` with your MongoDB URI:
    ```env
    MONGO_URI=your_mongodb_connection_string
    PORT=5000
    ```
4.  Seed the database with dummy data:
    ```bash
    npm run data:import
    ```
5.  Start the server:
    ```bash
    npm run dev
    ```

### 2. Frontend Setup
1.  Open a new terminal and navigate to the frontend folder:
    ```bash
    cd ecommerce-frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React app:
    ```bash
    npm start
    ```

The application will be available at `http://localhost:3000`.
