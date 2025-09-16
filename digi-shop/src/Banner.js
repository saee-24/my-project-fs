// src/JS/Banner.js
import React, { Component } from 'react';
import './App.css'; // ✅ using your existing css file

class Banner extends Component {
  render() {
    return (
      <div className="banner">
        <div className="banner-content">
          <p className="announcement">🚀 New Products Arriving Soon! Stay Tuned! 🚀</p>
        </div>
      </div>
    );
  }
}

export default Banner;
