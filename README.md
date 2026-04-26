# React E-Commerce Cart Application

A responsive e-commerce shopping cart application built with React, React Router, and Tailwind CSS. This project utilizes the Fake Store API to dynamically fetch and display products.

## Features

- **Product Catalog**: Fetches and displays products from the Fake Store API.
- **Shopping Cart**: Add and remove items from the cart.
- **Quantity Management**: Increase or decrease the quantity of items in the cart.
- **Dynamic Pricing**: Calculates total price dynamically based on item quantities.
- **Discount Calculation**: Automatically applies a 10% discount on the total cart value.
- **Responsive Design**: Styled with Tailwind CSS to ensure a mobile-friendly and responsive layout.
- **Client-side Routing**: Uses React Router to navigate between the product listing and the cart summary.

## Tech Stack

- **ReactJs** (with React Hooks)
- **React Router** for navigation
- **Tailwind CSS** for responsive styling
- **JavaScript (ES6+)** for application logic
- **Fake Store API** for mock backend data

## Getting Started

### Prerequisites

Ensure you have Node.js and npm installed.

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the provided localhost URL in your browser to view the application.

## Development

This project was built using Vite. The main styling configuration is done via Tailwind CSS (`tailwind.config.js` and `src/index.css`). State management is handled primarily at the top level (`App.jsx`) to share state between the Home and Cart routes.
