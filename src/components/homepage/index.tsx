import React from "react";
import Hero from "./Hero";
import Properties from "../properties";

function index() {
  return (
    <div>
      <Hero />
      <div className="m-8">
        <Properties />
      </div>
    </div>
  );
}

export default index;
