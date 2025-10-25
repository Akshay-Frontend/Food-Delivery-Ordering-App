import React from "react";
import { Link } from "react-router-dom";
import "./BackButton.css";

const BackButton = () => {
  return (
    <div>
      <Link to="/">
        <button className="back-btn"> BACK   </button>
      </Link>
    </div>
  );
};

export default BackButton;
