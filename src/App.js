import React from "react";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Endorsements from "./components/Endorsements";

function App() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <About />
        <Projects />
        <Endorsements />
      </main>
    </>
  );
}

export default App;
