# Technical Report: Mini Full-Stack E-Commerce Module

## 1. System Architecture Diagram

The system follows a classic Client-Server architecture using the MERN stack (MongoDB, Express, React, Node.js).

```mermaid
graph TD
    Client[Client (React 19)]
    Server[Server (Node.js + Express)]
    DB[(MongoDB Database)]

    Client -- HTTP Requests (Axios) --> Server
    Server -- Mongoose Queries --> DB
    DB -- JSON Data --> Server
    Server -- JSON Responses --> Client

    subgraph Frontend
    Router[React Router DOM]
    Redux[Redux Toolkit Store]
    Components[React Components]
    end

    subgraph Backend
    API[API Routes]
    Controllers[Controllers]
    Models[Mongoose Models]
    end
```

**Flow:**
1.  **User Interaction**: User interacts with the React frontend (e.g., searches for a product).
2.  **State Management**: Redux Toolkit manages global state (Cart, Product List).
3.  **API Request**: Axios sends an HTTP GET request to the Express backend.
4.  **Processing**: The backend Controller processes the request, applying filters (search, category, price).
5.  **Data Retrieval**: Mongoose fetches filtered data from MongoDB.
6.  **Response**: Data is returned as JSON and the UI updates dynamically.

## 2. API Endpoints List

The backend exposes the following RESTful API endpoints:

### Products
-   **GET /api/products**
    -   **Description**: Fetches a list of products.
    -   **Query Parameters**:
        -   `keyword`: Search term for name or description.
        -   `category`: Filter by product category.
        -   `minPrice`: Minimum price filter.
        -   `maxPrice`: Maximum price filter.
    -   **Response**: Array of product objects.

-   **GET /api/products/:id**
    -   **Description**: Fetches details for a single product by its MongoDB ID.
    -   **Response**: Single product object.

### Orders
-   **POST /api/orders**
    -   **Description**: Submits a new order.
    -   **Body**:
        ```json
        {
          "orderItems": [...],
          "shippingAddress": {...},
          "paymentMethod": "CreditCard",
          "itemsPrice": 100,
          "totalPrice": 100
        }
        ```
    -   **Response**: Confirmation object with simulated Order ID.

## 3. State Management Structure

State is managed using **Redux Toolkit** to ensure a predictable and easy-to-debug state flow.

-   **Store**: Centralized store configured in `src/app/store.js`.
-   **Slices**:
    -   **`productSlice`**: Manages the list of products, loading states (`idle`, `loading`, `succeeded`, `failed`), and errors. It uses `createAsyncThunk` for handling asynchronous API calls.
    -   **`cartSlice`**: Manages the shopping cart.
        -   **Actions**: `addToCartOptimistic`, `removeFromCart`, `updateCartQuantity`, `clearCart`.
        -   **Persistence**: Cart data is saved to `localStorage` to persist across page reloads.

## 4. Challenges and Creative Decisions

### Creative Decisions
-   **Optimistic UI Updates**: The `addToCartOptimistic` reducer updates the UI immediately when a user adds an item, providing a snappy experience. It performs a synchronous check against `countInStock` to prevent adding more items than available, without needing a server round-trip for every click.
-   **Dynamic Search & Filter**: Instead of filtering on the client side, the backend implements robust query parsing. This allows for scalable searching (by name/description) and filtering (by category/price) directly from the database.
-   **Component Modularity**: The UI is broken down into reusable components like `ProductCard`, `Loader`, `Message`, and `SearchBar` to maintain clean and maintainable code.

### Challenges
-   **Asynchronous State Handling**: Managing the loading and error states for network requests was handled using Redux Toolkit's `extraReducers` and `createAsyncThunk`, which simplified the boilerplate usually associated with async logic.
-   **Stock Validation**: Ensuring users cannot add more items to the cart than are available in stock required careful logic in the `cartSlice` to check the current quantity against `countInStock` before updating the state.

## 5. Screenshots of UI Pages

*(Note: Please include actual screenshots here for the final submission)*

1.  **Home Screen**: Displays product grid, search bar, and filters.
2.  **Product Details**: Shows large image, description, stock status, and "Add to Cart" button.
3.  **Cart Screen**: Lists selected items, allows quantity adjustment, and shows total price.
4.  **Checkout Screen**: Collects shipping info and simulates order placement.
