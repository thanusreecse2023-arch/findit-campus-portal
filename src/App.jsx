import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";
import ReportLostItem from "./pages/ReportLostItem";
import LostItems from "./pages/LostItems";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

import NotFound from "./pages/NotFound";

export default function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="app">
      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/items" element={<BrowseItems />} />

        <Route path="/items/:id" element={<ItemDetails />} />

        <Route path="/lost-items" element={<LostItems />} />

        <Route path="/report-lost" element={<ReportLostItem />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </div>
  );
}