// main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import router from "./Routes/Routes.jsx";
import AuthProvider from "./Context/AuthProvider.jsx";
import "./index.css";

// 1. Initialize React Query Client
const queryClient = new QueryClient();

// 2. Load Stripe public key (publishable key)
const stripePromise = loadStripe("pk_test_51RnMIWR1mmXNH2vyF7YvcAtvr6mIXMOk0iZckISpnW6fLwdUdDWJL1Emmk3gvFc5TQis13BR6THP2q2CkjwWhXJs0005k8IwVE");

// 3. Render your App with all providers
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Elements stripe={stripePromise}>
          <RouterProvider router={router} />
        </Elements>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
);
