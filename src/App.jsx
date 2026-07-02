import React from 'react';

function App() {
  const products = [
    { id: 101, title: "Apple iPhone 15", price: 285000, status: true },
    { id: 102, title: "Samsung Galaxy S24", price: 245000, status: true },
    { id: 103, title: "Dell XPS 13 Laptop", price: 395000, status: false },
    { id: 104, title: "Sony WH-1000XM5 Headphones", price: 98000, status: true },
    { id: 105, title: "Apple Watch Series 9", price: 145000, status: true },
    { id: 106, title: "LG 55-inch 4K Smart TV", price: 210000, status: false },
    { id: 107, title: "Canon EOS R50 Camera", price: 235000, status: true },
    { id: 108, title: "Logitech MX Master 3S Mouse", price: 32000, status: true },
  ];

  // Requirements Calculations
  const req1 = [...products].sort((a, b) => a.price - b.price);
  const req2 = products.filter(p => p.price > 45000).sort((a, b) => b.price - a.price);
  const req3 = products.map(p => ({ ...p, price: p.price * 1.10 }));
  const req4 = products.filter(p => p.title.toLowerCase().startsWith('a'));
  const req5 = [...products].sort((a, b) => b.price - a.price).slice(0, 3);
  const averagePrice = products.reduce((sum, p) => sum + p.price, 0) / products.length;
  const req6 = products.map(p => ({ ...p, label: p.price >= averagePrice ? "Above Average" : "Below Average" }));

  const renderList = (title, items, showLabel = false, isTenPercent = false) => (
    <div style={{ marginBottom: '25px', background: '#f9f9f9', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h4 style={{ color: '#2c3e50', marginTop: 0 }}>{title}</h4>
      <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
        {items.map(p => (
          <li key={p.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span><strong>{p.title}</strong></span>
            <span>
              Rs. {isTenPercent ? p.price.toFixed(0) : p.price.toLocaleString()}
              {showLabel && (
                <span style={{ marginLeft: '10px', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', color: '#fff', backgroundColor: p.label === "Above Average" ? "#2ecc71" : "#e74c3c" }}>
                  {p.label}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ borderBottom: '2px solid #2c3e50', paddingBottom: '10px', color: '#2c3e50' }}>React Assignment 02 - Product Analytics</h2>
      <div style={{ margin: '15px 0', padding: '10px', background: '#e8f4f8', borderRadius: '5px', fontWeight: 'bold' }}>
        Total Average Price: Rs. {averagePrice.toLocaleString()}
      </div>
      
      {renderList("1) Sorted by Price: Low to High", req1)}
      {renderList("2) Products > Rs. 45,000 (High to Low)", req2)}
      {renderList("3) 10% Price Hike Applied", req3, false, true)}
      {renderList("4) Products Starting with 'A'", req4)}
      {renderList("5) Top 3 Most Expensive Products", req5)}
      {renderList("6) Product Price Status (vs Average)", req6, true)}
    </div>
  );
}

export default App;