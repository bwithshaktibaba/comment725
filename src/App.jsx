import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HandleMatch from "./components/HandleMatch";

const App = () => (
  <Router>
    <Header />
    <HandleMatch />
    <Footer />
  </Router>
);

export default App;
