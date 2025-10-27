"use client";
import dynamic from "next/dynamic";

const Homepage = dynamic(() => import("@/components/homepage"));

export default function Home() {
  return (
    <main className="">
      <Homepage />
    </main>
  );
}
