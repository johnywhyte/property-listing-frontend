"use client";
import React from "react";

import MiniHeader from "@/components/layout/MiniMenu";
import Navbar from "@/components/layout/Navbar";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full">
      <MiniHeader />
      <Navbar />
      <div className="">{children}</div>
    </div>
  );
}
