import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import products from "./pages/products";
import cart from "./pages/cart";
import admin from "./pages/admin";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#eee", display: "flex", gap: "10px" }}>
        <Link to="/">หน้าแรก</Link>
        <Link to="/products">สินค้า</Link>
        <Link to="/cart">ตะกร้า</Link>
        <Link to="/admin">แอดมิน</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<products />} />
        <Route path="/cart" element={<cart />} />
        <Route path="/admin" element={<admin />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);