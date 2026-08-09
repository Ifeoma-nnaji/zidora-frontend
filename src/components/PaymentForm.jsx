import {
  PaymentElement,
  useStripe,
  useElements
} from "@stripe/react-stripe-js";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/api";

function PaymentForm({
  checkoutData,
  setCart
}) {

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!checkoutData) {

      setError(
        "Checkout session expired."
      );

      return;

    }

    if (!stripe || !elements) {

      return;

    }

    setLoading(true);

    setError("");

    const {
      error: stripeError,
      paymentIntent
    } = await stripe.confirmPayment({

      elements,

      confirmParams: {

        receipt_email:
          checkoutData.email

      },

      redirect: "if_required"

    });

    if (stripeError) {

      setError(
        stripeError.message
      );

      setLoading(false);

      return;

    }

    if (
      paymentIntent &&
      paymentIntent.status ===
        "succeeded"
    ) {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const headers =
          token
            ? {
                Authorization:
                  `Bearer ${token}`
              }
            : {};

        const items =
          checkoutData.items.map(
            (item) => ({
              id: item.id,
              quantity:
                item.quantity,
              price:
                Number(
                  item.price
                )
            })
          );

        await api.post(
          "/orders",
          {
            customerName:
              checkoutData.customerName,

            email:
              checkoutData.email,

            phone:
              checkoutData.phone,

            deliveryAddress:
              checkoutData.deliveryAddress,

            totalAmount:
              checkoutData.totalAmount,

            items
          },
          {
            headers
          }
        );

        localStorage.removeItem(
          "checkoutData"
        );

        localStorage.removeItem(
          "cart"
        );

        setCart([]);

        navigate(
          "/order-success"
        );

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data
            ?.message ||
            "Payment succeeded, but the order could not be saved."
        );

      }

    }

    setLoading(false);

  };

  return (

    <form
      className="payment-form"
      onSubmit={handleSubmit}
    >

      {error && (

        <div className="payment-error">

          {error}

        </div>

      )}

      <div className="payment-element">

        <PaymentElement
          options={{
            layout: "tabs"
          }}
        />

      </div>

      <button
        type="submit"
        className="pay-btn"
        disabled={
          !stripe ||
          !elements ||
          loading
        }
      >

        {loading
          ? "Processing Payment..."
          : `Pay $${Number(
              checkoutData.totalAmount
            ).toFixed(2)}`}

      </button>

    </form>

  );

}

export default PaymentForm;