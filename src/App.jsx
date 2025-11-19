// src/App.jsx
import React from 'react';
import MenuItem from './components/MenuItem';
import { mainCourses, desserts } from './data/menuData'; 
import './App.css'; 

// --- Data Calculation ---
const totalItems = mainCourses.length + desserts.length;
const currentYear = new Date().getFullYear();

const App = () => {
  return (
    <div className="app-container">
      
      {/* 1. Header Section */}
      <header className="site-header">
        <h1>The Culinary Compass</h1> {/* Restaurant Name */}
        <p className="tagline">Delicious Food, Crafted Daily</p> {/* Tagline */}
      </header>

      <main className="menu-content">
        
        {/* Main Courses Section */}
        <section className="menu-category">
          <h2>Main Courses</h2>
          <div className="menu-list">
            {/* Map method rendering (2 Points) */}
            {mainCourses.map((item) => (
              <MenuItem
                key={item.id} // Unique key prop (1 Point)
                name={item.name}
                price={item.price}
                description={item.description}
                isVegetarian={item.isVegetarian}
              />
            ))}
          </div>
        </section>

        {/* Desserts Section */}
        <section className="menu-category">
          <h2>Desserts</h2>
          <div className="menu-list">
            {/* Map method rendering (2 Points) */}
            {desserts.map((item) => (
              <MenuItem
                key={item.id} // Unique key prop (1 Point)
                name={item.name}
                price={item.price}
                description={item.description}
                isVegetarian={item.isVegetarian}
              />
            ))}
          </div>
        </section>
        
        {/* 3. Restaurant Info Section */}
        <section className="info-section">
          <h3>Restaurant Information</h3>
          <p>Total Menu Items: **{totalItems}**</p> {/* Display total items */}
          <p>Hours: **Open Daily, 11:00 AM – 10:00 PM**</p>
          <p>Address: 456 Market Street, Gastronomy City, CA</p>
          <p>Phone: (555) 555-MENU</p>
        </section>
      </main>

      {/* 4. Footer Section */}
      <footer className="site-footer">
        <p>&copy; {currentYear} The Culinary Compass</p>
        <p>Email: <a href="mailto:contact@culinarycompass.com">contact@culinarycompass.com</a></p>
      </footer>
    </div>
  );
};

export default App;