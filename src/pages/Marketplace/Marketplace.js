import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Marketplace.css";

const Marketplace = () => {
  const items = [1, 2, 3, 4];

  return (
    <>
      <Navbar />

      <div className="market-layout">
        <Sidebar />

        <div className="market-page">
          <h2>Marketplace</h2>

          <div className="market-grid">
            {items.map((item) => (
              <div className="market-card" key={item}>
                <div className="market-img"></div>
                <h4>Item {item}</h4>
                <p>₹500</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Marketplace;