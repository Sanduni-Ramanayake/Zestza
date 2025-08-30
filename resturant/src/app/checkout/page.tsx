"use client";

import Image from "next/image";
import React, { useState } from "react";

const CheckoutPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    phone: "",
    paymentMethod: "cash",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your order! Zestza will deliver soon 🍕");
    setFormData({
      fullName: "",
      email: "",
      address: "",
      phone: "",
      paymentMethod: "cash",
    });
  };

  return (
    <div className="min-h-screen bg-amber-900/5 pt-10 px-4 sm:px-8 md:px-12 pb-14 font-roboto">
      <h1 className="text-3xl sm:text-4xl font-bold text-amber-950 mb-8 text-center ">
        Complete Your Order
      </h1>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl shadow-lg p-8 border border-amber-900">
        {/* Left Side: Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 text-amber-950"
          noValidate
        >
          <div>
            <label
              htmlFor="fullName"
              className="block mb-1 font-semibold text-lg"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-amber-900 transition"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 font-semibold text-lg">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-amber-900 transition"
            />
          </div>

          <div>
            <label
              htmlFor="address"
              className="block mb-1 font-semibold text-lg"
            >
              Delivery Address
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Foodie Street, Colombo, Sri Lanka"
              rows={3}
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2 resize-none focus:outline-none focus:ring-1 focus:ring-amber-900 transition"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block mb-1 font-semibold text-lg">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+94 71 234 5678"
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-amber-900 transition"
            />
          </div>

          <div>
            <label
              htmlFor="paymentMethod"
              className="block mb-1 font-semibold text-lg"
            >
              Payment Method
            </label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-amber-900 transition"
            >
              <option value="cash">Cash on Delivery</option>
              <option value="card">Credit / Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="pickup">Pickup at Zestza</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-amber-900 hover:bg-amber-950 text-white font-bold py-3 rounded-xl shadow-lg transition"
          >
            Place Order
          </button>
        </form>

        {/* Right Side: Image + Summary */}
        <div className="flex flex-col items-center text-center text-amber-950 space-y-6">
          <Image
            src="/tempory/Fiery.png"
            alt="Delicious Fiery Volcano Pizza"
            width={320}
            height={320}
            className="rounded-3xl shadow-lg"
            priority
          />
          <h2 className="text-xl font-extrabold">
            Your Zestza Pizza is almost ready! 🍕🔥
          </h2>
          <p className="text-base max-w-sm mx-auto">
            Review your details and place the order. We’ll deliver the freshest,
            hottest pizza straight to your doorstep in no time!
          </p>
          <div className="w-full max-w-sm bg-amber-900/5  border border-amber-800/30 rounded-xl p-5 text-left shadow-inner">
            <h3 className="font-bold text-lg mb-3 border-b border-amber-800/30  pb-1">
              Order Summary
            </h3>
            <div className="flex justify-between mb-1 text-sm md:text-base">
              <span>3 Items</span>
              <span className="font-semibold">$192.40</span>
            </div>
            <div className="flex justify-between mb-1 text-sm md:text-base">
              <span>Service Cost</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between mb-3 text-sm md:text-base">
              <span>Delivery</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between text-base md:text-lg font-bold border-t border-amber-800/30  pt-1">
              <span>Total (incl. VAT)</span>
              <span>$192.40</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
