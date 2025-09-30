# Shop\.co - A Modern E-commerce Experience

Shop\.co is a sleek and responsive e-commerce web application designed for fashion enthusiasts. Built with React and Vite, it offers a seamless shopping experience for browsing, searching, and discovering the latest trends in clothing and accessories. The application fetches product data from the DummyJSON API to demonstrate its features in a real-world context.

## Key Features

-   **Dynamic Product Catalog:** Browse products across various categories like Men's Fashion (shirts, watches) and Women's Fashion (dresses, bags, jewelry).
-   **Powerful Search:** Instantly find products with a responsive search bar that provides results on a dedicated category page.
-   **Advanced Filtering & Sorting:** Refine search results with multi-faceted filters for price range, color, and size. Sort products by price (high-to-low, low-to-high) or user ratings.
-   **Detailed Product Pages:** View comprehensive product details, including multiple images with a thumbnail gallery, descriptions, pricing, discounts, and customer reviews.
-   **Interactive UI:** Engage with product collection carousels (powered by Swiper.js) and an intuitive price range slider from Material-UI.
-   **Responsive Design:** Enjoy a fully responsive layout that adapts to any screen size, from mobile phones to desktops, featuring a collapsible sidebar navigation for smaller screens.

## Tech Stack

-   **Framework:** React
-   **Build Tool:** Vite
-   **Routing:** React Router
-   **Styling:** Bootstrap, Custom CSS
-   **UI Libraries:**
    -   Material-UI (for Slider and Rating components)
    -   Swiper.js (for product carousels)
    -   React Icons
-   **API Communication:** Axios for making HTTP requests to the [DummyJSON API](https://dummyjson.com/).
-   **Linting:** ESLint

## Project Structure

The project follows a standard React application structure, organizing components and pages for clarity and maintainability.

```
/src
├── assets/         # Static assets like fonts and images
├── components/     # Reusable React components (Navbar, Footer, Product cards, etc.)
├── pages/          # Page-level components corresponding to routes (HomePage, ProductPage, etc.)
├── App.jsx         # Main application component with routing logic
└── main.jsx        # Entry point of the application
```

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   Node.js (v18 or later)
-   npm or a compatible package manager

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/ahmedeltelbanii/Shop.co.git
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd Shop.co
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```

### Running the Application

1.  **Start the development server:**
    ```sh
    npm run dev
    ```
    This will start the Vite development server with Hot Module Replacement (HMR).

2.  **Open your browser:**
    Navigate to `http://localhost:5173` (or the port specified in your terminal).

## Available Scripts

In the project directory, you can run the following commands:

-   `npm run dev`: Starts the application in development mode.
-   `npm run build`: Builds the application for production in the `dist` folder.
-   `npm run lint`: Lints the project files using ESLint.
-   `npm run preview`: Starts a local server to preview the production build.