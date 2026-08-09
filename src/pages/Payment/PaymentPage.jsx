import { useState, useEffect } from "react";

import Navbar from "../../components/Navbar";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import PaymentForm from "../../components/PaymentForm";
import api from "../../api/api";

import "./PaymentPage.css";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
);

function PaymentPage({ cart, setCart }) {
  const checkoutData = JSON.parse(
    localStorage.getItem("checkoutData")
  );

  const [clientSecret, setClientSecret] =
    useState("");

  const [loading, setLoading] =
    useState(!!checkoutData);

  const [error, setError] =
    useState("");

  useEffect(() => {

    if (!checkoutData) {
      return;
    }

    const createPaymentIntent = async () => {

      try {

        const response =
          await api.post(
            "/payments/create-payment-intent",
            {
              amount:
                checkoutData.totalAmount,

              currency: "usd",

              customerName:
                checkoutData.customerName,

              email:
                checkoutData.email
            }
          );

        if (
          response.data.success
        ) {

          setClientSecret(
            response.data.clientSecret
          );

        } else {

          setError(
            "Unable to initialize payment."
          );

        }

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data
            ?.message ||
            "Unable to initialize payment."
        );

      } finally {

        setLoading(false);

      }

    };

    createPaymentIntent();

  }, [checkoutData]);

  if (!checkoutData) {

    return (
      <>
        <Navbar cart={cart} />

        <div className="payment-page">

          <h2>
            No checkout information found.
          </h2>

        </div>
      </>
    );

  }

  if (loading) {

    return (
      <>
        <Navbar cart={cart} />

        <div className="payment-page">

          <h2>
            Preparing secure payment...
          </h2>

        </div>
      </>
    );

  }

  if (error) {

    return (
      <>
        <Navbar cart={cart} />

        <div className="payment-page">

          <h2>
            {error}
          </h2>

        </div>
      </>
    );

  }

  const options = {
    clientSecret,
    appearance: {
      theme: "stripe"
    }
  };

  return (
    <>
      <Navbar cart={cart} />

      <div className="payment-page">

        <h1>
          Secure Checkout
        </h1>

        <Elements
          stripe={stripePromise}
          options={options}
        >

          <PaymentForm
            checkoutData={checkoutData}
            setCart={setCart}
          />

        </Elements>

      </div>
    </>
  );
}

export default PaymentPage;