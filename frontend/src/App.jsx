import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import Courses from "./pages/Courses";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/courses" element={<Courses />} />
          {/* Fallback Catch-All Route Optimization */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  404 // ROUTE_NOT_FOUND
                </h1>
                <p className="text-xs text-brand-gray uppercase">
                  The requested system architecture interface could not be
                  resolved.
                </p>
              </div>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
