import React from "react";

const OrdersPage = () => {
  return (
    <div className="min-h-screen pt-20 pb-20 px-4 lg:px-20 xl:px-40 bg-white">
      <h2 className="text-2xl font-semibold mb-6">Your Orders</h2>
      <table className="w-full border-separate border-spacing-3">
        <thead>
          <tr className="text-left bg-gray-200 text-sm md:text-base">
            <th className="hidden md:table-cell py-2 px-3">Order ID</th>
            <th className="py-2 px-3">Date</th>
            <th className="py-2 px-3">Total</th>
            <th className="hidden md:table-cell py-2 px-3">Items</th>
            <th className="py-2 px-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-sm md:text-base bg-amber-900/5">
            <td className="hidden md:table-cell py-4 px-3">ORD-9023A1</td>
            <td className="py-4 px-3">2025-07-17</td>
            <td className="py-4 px-3">$45.00</td>
            <td className="hidden md:table-cell py-4 px-3">
              Chicken Burger (2), Fries (1), Sprite 500ml (2)
            </td>
            <td className="py-4 px-3 text-yellow-600 font-medium">Preparing</td>
          </tr>
          <tr className="text-sm md:text-base odd:bg-gray-100">
            <td className="hidden md:table-cell py-4 px-3">ORD-9023A2</td>
            <td className="py-4 px-3">2025-07-15</td>
            <td className="py-4 px-3">$38.50</td>
            <td className="hidden md:table-cell py-4 px-3">
              Veg Pizza (1), Garlic Bread (1), Pepsi 1L (1)
            </td>
            <td className="py-4 px-3 text-green-600 font-medium">Delivered</td>
          </tr>
          <tr className="text-sm md:text-base odd:bg-gray-100">
            <td className="hidden md:table-cell py-4 px-3">ORD-9023A3</td>
            <td className="py-4 px-3">2025-07-12</td>
            <td className="py-4 px-3">$22.90</td>
            <td className="hidden md:table-cell py-4 px-3">
              Cheese Sandwich (1), Iced Tea (1)
            </td>
            <td className="py-4 px-3 text-red-600 font-medium">Cancelled</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default OrdersPage;
