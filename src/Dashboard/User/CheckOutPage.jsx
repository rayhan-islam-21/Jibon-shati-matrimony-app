import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useParams } from "react-router";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import useAuth from "../../Hooks/useAuth";

const CheckOutPage = () => {
    const {id} = useParams()
    const axiosSecure = useAxiosSecret()
    const {user} = useAuth()
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState("");
  const [success, setSuccess] = useState("");

  const {isPending,data: biodata =[]} = useQuery({
    queryKey:['biodata',id],
    queryFn:async ()=> {
        const res = await axiosSecure.get(`/biodata/${id}`)
        return res.data
    }
  })

const amount = 50;
const amountInCents = amount*100;

  console.log(biodata)

  if(isPending){
    return "Loading.."
  }

 const handleSubmit = async (event) => {
  event.preventDefault();
  setCardError("");
  setSuccess("");

  if (!stripe || !elements) return;

  const card = elements.getElement(CardElement);
  if (!card) return;

  // Step 1: Create Payment Method
  const { error, paymentMethod } = await stripe.createPaymentMethod({
    type: "card",
    card,
  });

  if (error) {
    setCardError(error.message);
    return;
  }

  // Step 2: Call backend to create Payment Intent
  try {
    const res = await axiosSecure.post("/create-payment-intent", {
      amountInCents,
      id,
    });

    const clientSecret = res.data.clientSecret;

    // Step 3: Confirm Payment
    const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card,
        billing_details: {
          name: user?.displayName, // You can use user.name if logged in
          email:user?.email, // You can use user.email if logged in
        },
      },
    });

    if (confirmError) {
      setCardError(confirmError.message);
    } else if (paymentIntent.status === "succeeded") {
      setSuccess("✅ Payment successful!");
      console.log("💳 PaymentIntent:", paymentIntent);
    }
  } catch (err) {
    setCardError("Server Error. Try again.");
    console.error(err);
  }
};


  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold text-center mb-6">Checkout</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border border-gray-300 rounded-md p-4">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#9e2146",
                },
              },
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!stripe}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
        >
          Pay {amount}$
        </button>
      </form>

      {cardError && (
        <p className="text-red-500 text-sm mt-4 text-center">{cardError}</p>
      )}
      {success && (
        <p className="text-green-500 text-sm mt-4 text-center">{success}</p>
      )}
    </div>
  );
};

export default CheckOutPage;
