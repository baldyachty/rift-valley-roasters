import React from "react";
import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import { StoreProvider } from "./context/StoreContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CoffeeDetail from "./pages/CoffeeDetail";
import AdminPortal from "./pages/AdminPortal";

function App() {
  return (
    <StoreProvider>
      <div className="app-shell">
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:id" element={<CoffeeDetail />} />
            <Route path="/admin" element={<AdminPortal />} />
          </Routes>
        </main>
      </div>
    </StoreProvider>
  );
}

export default App;
