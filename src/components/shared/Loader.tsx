"use client";

import { Loader as LoaderI } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex h-full min-h-screen w-full flex-col items-center justify-center gap-8 bg-fade-primary">
      <LoaderI size={26} className="animate-spin text-[#005C5C]" />
    </div>
  );
};

export default Loader;
