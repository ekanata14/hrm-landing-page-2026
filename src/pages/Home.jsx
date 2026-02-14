import React from "react";
import Hero from "../components/sections/Hero";
import Activities from "../components/sections/Activities";
import Gallery from "../components/sections/Gallery";
import Team from "../components/sections/Team";

const Home = () => {
  return (
    <>
      <Hero />
      <Activities />
      <Gallery />
      <Team />
    </>
  );
};

export default Home;
