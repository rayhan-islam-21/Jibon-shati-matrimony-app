import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import React from "react";
import CheckoutPage from "../CheckOutPage";

const stripePromise = loadStripe(
  "pk_test_51RnMIWR1mmXNH2vyF7YvcAtvr6mIXMOk0iZckISpnW6fLwdUdDWJL1Emmk3gvFc5TQis13BR6THP2q2CkjwWhXJs0005k8IwVE"
);

const Payment = () => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutPage />
    </Elements>
  );
};

export default Payment;
