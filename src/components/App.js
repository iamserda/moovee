import React from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

export default function App(){
  return(
    <div className="app-root">
      <Header />
      <Main />
      <Footer />
      <SpeedInsights />
    </div>
  )  
}