import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useParams } from "react-router";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import useAuth from "./../../Hooks/useAuth";
import PaymentSuccess from "../../Components/PaymentSuccess";
import toast, { Toaster } from "react-hot-toast";

const CheckOutPage = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecret();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { isPending, data: biodata = {} } = useQuery({
    queryKey: ["biodata", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/biodata/${id}`);
      return res.data;
    },
  });

  const amount = 5;
  const amountInCents = amount * 100;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setCardError("");
    setSuccess("");
    setLoading(true);

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      setCardError(error.message);
      setLoading(false);
      return;
    }

    const { data: clientSecretData } = await axiosSecure.post(
      "/create-payment-intent",
      {
        amountInCents,
        id,
      }
    );

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecretData.clientSecret, {
        payment_method: paymentMethod.id,
        receipt_email: user?.email,
      });

    if (confirmError) {
      setCardError(confirmError.message);
    } else if (paymentIntent.status === "succeeded") {
      setSuccess("Payment successful! Contact request submitted.");
      try {
        const res = await axiosSecure.post("/contact-request", {
          biodataId: biodata.biodataId,
          userEmail: user?.email,
          status: "pending",
          paymentId: paymentIntent.id,
          requestedName: biodata.name,
          requesterName: user?.displayName,
          mobile: biodata.mobileNumber,
          requestedEmail: biodata.email,
        });

        if (res.data.insertedId) {
          toast.success("Contact request submitted successfully!");
        }
      } catch (error) {
        if (error.response && error.response.status === 409) {
          toast.error("You already requested contact info for this biodata.");
        } else {
          toast.error("Something went wrong. Try again later.");
        }
      }
      setTimeout(() => {
        setIsSuccess(true);
      }, 1000);
    }
    setLoading(false);
  };

  if (isPending)
    return <div className="text-center py-10">Loading Payment</div>;

  if (isSuccess) {
    return <PaymentSuccess />;
  }

  return (
    <div className="max-w-xl mx-auto p-8 mt-12 mb-16 bg-white rounded-2xl shadow-md border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        Contact Info Request
      </h2>
      <Toaster></Toaster>
      <p className="text-sm text-gray-600 text-center mb-6">
        To access{" "}
        <span className="font-medium text-indigo-600">{biodata?.name}'s</span>{" "}
        contact info, complete the form and pay <strong>${amount}</strong>.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Biodata ID 
          </label>
            <input
            type="text"
            value={biodata?.biodataId || ""}
            readOnly
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Payment for BioData
          </label>
          <input
            type="text"
            value={id}
            readOnly
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Email
          </label>
          <input
            type="email"
            value={user?.email}
            readOnly
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Card Details
          </label>
          <div className="p-3 border border-gray-300 rounded-lg bg-white shadow-sm">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#32325d",
                    "::placeholder": { color: "#a0aec0" },
                  },
                  invalid: { color: "#fa755a" },
                },
              }}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!stripe || loading}
          className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-200"
        >
          {loading ? "Processing..." : `Pay $${amount} & Submit Request`}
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
