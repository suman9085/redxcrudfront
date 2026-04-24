import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Registration from "./Registration";
import Login from "./Login";
import UserDetails from "./UserDetails";
import Portfolio from "./Portfolio";
import PageNotfound from "./PageNotfound";
import Header from "./Header";

function Routess() {
  return (
    <div>
        <BrowserRouter>
        <Header/>
         <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/userdetails" element={<UserDetails />} />
        <Route path="/portfolio/:id" element={<Portfolio />} />
        <Route path="*" element={<PageNotfound />} />
      </Routes>
        </BrowserRouter>
     
    </div>
  );
}

export default Routess;
