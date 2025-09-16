import React, { Component } from "react";
import "./App.css";

class Offers extends Component {
  render() {
    const { offers } = this.props;

    return (
      <div className="offers-section">
        {offers.map(({ title, discount }) => (
          <div className="offer-card" key={title}>
            <h3>{`${title} - Save ${discount}% Today!`}</h3>
          </div>
        ))}
      </div>
    );
  }
}

export default Offers;
