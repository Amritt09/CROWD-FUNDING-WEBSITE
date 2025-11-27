import React, { useState } from "react";
import "./DonationPage.css";

export default function DonationPage() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const goal = 250000;
  const raised = 112500;
  const progress = (raised / goal) * 100;

  const handleDonate = (e) => {
    e.preventDefault();

    if (!amount || amount <= 0) {
      setMessage("⚠ Please enter a valid donation amount.");
      return;
    }

    setMessage(`🎉 Thank you for donating ₹${amount}! Your support matters ❤️`);
    setAmount("");
  };

  return (
    <div className="donation-wrapper">
      <div className="donation-left">
        <img
          src="https://www.bing.com/th/id/OIP.glqUHXis-_hpuU9PaBg9MQHaFc?w=270&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2"
          alt="Project"
          className="donation-cover"
        />
      </div>

      <div className="donation-right">
        <h1 className="donation-title">Clean Water for Rural Village</h1>
        <p className="donation-summary">
          Help us provide safe drinking water to 2,300+ people by installing
          a borewell and water purification system.
        </p>

        {/* Progress Section */}
        <div className="progress-box">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="progress-info">
            <span>₹{raised.toLocaleString()} raised</span>
            <span>of ₹{goal.toLocaleString()}</span>
          </div>
        </div>

        {/* Donation Form */}
        <form className="donation-form" onSubmit={handleDonate}>
          <label>Enter Donation Amount (₹)</label>
          <input
            type="number"
            placeholder="500 / 1000 / 2000 ..."
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button type="submit" className="donate-btn">
            Donate Now 💚
          </button>
        </form>

        {message && <p className="donation-msg">{message}</p>}

        <p className="donation-footer-text">
          Every rupee brings clean water closer to families who need it most.
        </p>
      </div>
    </div>
  );
}

