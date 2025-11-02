// src/pages/Header.jsx
import React from "react";
import { Link } from "react-router-dom"; // optional if you want logo clickable

const Header = () => {
  return (
    <header style={styles.header}>
      {/* Logo */}
      <Link to="/">
        <img
          src="/T.png" // path from public folder
          alt="Site Logo"
          style={styles.logo}
        />
      </Link>
    </header>
  );
};

// Inline styles
const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#f8f8f8",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  logo: {
    height: "40px",
    cursor: "pointer",
  },
};

export default Header;
