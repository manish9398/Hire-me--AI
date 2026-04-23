import React from "react";
import Header from "./_components/Header";

function DashboardLayout({ children }) {
  return (
    <div className="bg-[#020617] min-h-screen text-white">

      {/* ✅ ONLY ONE NAVBAR */}
      <Header />

      {/* ✅ PAGE CONTENT */}
      <div className="mx-5 md:mx-20 lg:mx-36 py-10">
        {children}
      </div>

    </div>
  );
}

export default DashboardLayout;