// import React, { useState } from "react";
// import StripeCheckout from "react-stripe-checkout";
// const Payment = () => {
//   const [product, setProduct] = useState({
//     name: "React course",
//     price: 2000 * 100,
//     productBy: "manik",
//   });
//   const makePayment =(token)=>{
//     const body={
//         token,
//         product
//     }
//     const headers={
//         "content-type":"application/json"
//     }
//     return fetch("http://localhost:5000/payment",{
//         method:"POST",
//         headers,
//         body:JSON.stringify(body)
//     }).then((response)=>{
//         console.log(response);
//     }).catch((err)=>{
//         console.log(err);

//     })
//   }
//   return (
//     <div>
//       <StripeCheckout
//       stripeKey="pk_test_51SN2H6QCrtF8Ok4qM9USPhx7o3aFI5RJKC8BSBEg9geGirVPJP746C8LfoGnN1osIwfdeXJLdW5IQOxaMPf6qwOz00FXinYDk6"
//       name="Buy React Course"
//       amount={product.price}
//       currency="INR"
//       token={makePayment}
//       >
//         <button>Buy React Course at{product.price / 100}</button>
//       </StripeCheckout>
//     </div>
//   );
// };

// export default Payment;

import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe("pk_test_51SN2H6QCrtF8Ok4q...");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const card = elements.getElement(CardElement);
    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      console.log(error);
      return;
    }

    const res = await fetch("http://localhost:5000/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentMethodId: paymentMethod.id,
        amount: 2000 * 100,
      }),
    });

    const data = await res.json();

    if (data.requiresAction) {
      const result = await stripe.handleCardAction(data.clientSecret);

      if (result.error) {
        console.log("3D Secure failed", result.error);
        return;
      }

      // Confirm second time
      const finalRes = await fetch("http://localhost:5000/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethodId: result.paymentIntent.payment_method,
          amount: 2000 * 100,
        }),
      });

      const finalData = await finalRes.json();
      console.log("Final payment:", finalData);
      return;
    }

    console.log("Payment success:", data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit">Buy React Course ₹2000</button>
    </form>
  );
}

export default function Payment() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
