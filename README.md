# Aetheria Market

Welcome to Aetheria Market, a sophisticated and modern e-commerce platform prototype built with a forward-thinking tech stack. This application showcases a seamless, luxury shopping experience, complete with AI-driven product recommendations that adapt to user behavior in real-time.

The user interface is designed to be elegant and immersive, featuring a dark theme, premium typography, and a clean, responsive layout that provides an exceptional user experience on any device.

## Features

- **Elegant Product Showcase**: A beautifully designed, responsive grid displays the available luxury products with refined styling and hover effects.
- **Dynamic Shopping Cart**: Users can add, remove, and adjust the quantity of items in their cart via a sleek slide-out panel.
- **AI-Powered Recommendations**: The application leverages Generative AI to provide a personalized shopping experience.
  - **Initial Recommendations**: For new users, recommendations are based on general popularity and product data.
  - **Feedback-Driven Suggestions**: As users "like" or "dislike" products, the AI refines its recommendations to better match their tastes.
  - **Similar Items in Cart**: When an item is added to the cart, a toast notification suggests similar products, encouraging further exploration.
- **Global State Management**: A React Context-based approach (`AppContext`) manages the state of the shopping cart, user preferences (likes/dislikes), and viewed products across the application.
- **Responsive Design**: The application is fully responsive, offering a seamless experience from mobile to desktop.
- **Modern UI Components**: Built using the stylish and accessible components from ShadCN UI, tailored for a luxury aesthetic.

## Tech Stack

This project is built on a modern, server-centric, and AI-first foundation.

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit) (with Google's Gemini models)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later recommended)
- [npm](https://www.npmjs.com/) or a compatible package manager

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <your-repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Application

To run the application, you need to start both the Next.js development server and the Genkit server for the AI flows.

1.  **Start the development server**:
    The main application runs on `http://localhost:9002`.
    ```bash
    npm run dev
    ```

2.  **Start the Genkit server**:
    The AI flows are managed by Genkit, which runs on a separate port. This command will watch for changes in your AI flow files. Open a new terminal for this command.
    ```bash
    npm run genkit:watch
    ```

## Project Structure

Here's an overview of the key directories in the project:

- `src/app/`: The core of the Next.js application, using the App Router.
  - `page.tsx`: The main entry point and homepage for the marketplace.
  - `layout.tsx`: The root layout for the application, including font setup and the main HTML structure.
  - `globals.css`: Global styles, Tailwind CSS configuration, and theme variables.
- `src/components/`: Contains all the React components.
  - `app/`: Components specific to the application's functionality (e.g., `ProductGrid`, `Header`, `CartSheet`).
  - `ui/`: Reusable UI components from ShadCN, which form the building blocks of the interface.
- `src/ai/`: Home to all Genkit-related code.
  - `flows/`: Contains the AI flows for generating product recommendations.
    - `product-recommendations.ts`: Generates initial recommendations for new users.
    - `feedback-driven-recommendations.ts`: Refines recommendations based on user likes and dislikes.
    - `similar-products-in-cart.ts`: Suggests similar items when a product is added to the cart.
  - `genkit.ts`: Genkit initialization and global configuration.
- `src/context/`: Contains the React Context provider (`app-context.tsx`) for global state management.
- `src/lib/`: Includes utility functions, data definitions, and type interfaces.
  - `data.ts`: The static product data for the application.
  - `types.ts`: TypeScript type definitions for `Product` and `CartItem`.
  - `utils.ts`: Utility functions, including `cn` for merging Tailwind classes.
- `public/`: Static assets are placed here.
- `package.json`: Lists all project dependencies and npm scripts.
- `tailwind.config.ts`: Configuration for Tailwind CSS, including custom fonts and colors.
- `next.config.ts`: Configuration for Next.js, including image remote patterns.
