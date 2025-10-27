import React from "react";
import Image from "next/image";

function Hero() {
  return (
    <div>
      <Image
        src="/hero_image.png"
        alt="Nosbaan Hero Image"
        width={1920}
        height={1080}
        className="w-full h-auto"
      />
    </div>
  );
}

export default Hero;
