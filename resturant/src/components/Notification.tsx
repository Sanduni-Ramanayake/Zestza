import React from "react";

function Notification() {
  return (
    <div className="h-12 w-full bg-gradient-to-r from-amber-900 to-white text-black px-6 flex items-center justify-center text-center text-sm md:text-base font-medium tracking-wide cursor-pointer animate-pulse z-40 sticky top-0 left-0">
      🍕 Enjoy FREE delivery on orders above $50! Tap here to order now.
    </div>
  );
}

export default Notification;
