import React from "react";

function Footer() {
  return (
    <div className="h-16 bg-amber-950/90 text-white flex items-center justify-center">
      <p className="text-sm">
        © {new Date().getFullYear()} Zestza. All rights reserved.
      </p>
    </div>
  );
}
export default Footer;
