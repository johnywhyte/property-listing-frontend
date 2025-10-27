"use client";

import { useEffect, useState } from "react";

const useNavBg = () => {
  const [clientWindowHeight, setClientWindowHeight] = useState<number>(0);
  const handleScroll = () => {
    setClientWindowHeight(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const backgroundTransparent = Math.min(clientWindowHeight / 600, 1);

  return backgroundTransparent;
};

export default useNavBg;
