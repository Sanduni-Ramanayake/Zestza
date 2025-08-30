// app/contact/page.tsx OR pages/contact.tsx

"use client"; // only needed if you're using app directory and form needs interactivity

import React, { useState } from "react";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen p-10 lg:px-20 xl:px-40 flex flex-col gap-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-amber-950/90">
        Get in Touch
      </h1>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Left Contact Info */}
        <div className="md:w-1/2 space-y-4 text-gray-800">
          <h2 className="text-2xl font-semibold">Contact Details</h2>
          <p>📍 Address: 123 Foodie Street, Colombo, Sri Lanka</p>
          <p>📞 Phone: +94 11 234 5678</p>
          <p>📧 Email: support@yourfoodapp.com</p>
          <p>🕒 Hours: 9 AM – 10 PM (Mon – Sun)</p>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="md:w-1/2 flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-3 border border-gray-300 rounded-md"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-3 border border-gray-300 rounded-md"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
            className="p-3 border border-gray-300 rounded-md"
          />
          <button
            type="submit"
            className="bg-amber-900 hover:bg-amber-950 text-white font-semibold py-3 px-6 rounded-md"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
