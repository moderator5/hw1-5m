// import { useState } from 'react';
import About from "./components/about/About";
import Banner from "./components/banner/Banner";
import { Header } from "./components/header/Header";
import "./app.scss";

function App() {
  
  return (
    <div className="container">
      <Header />
      <Banner />
      <About />
    </div>
  );
}

export default App;
