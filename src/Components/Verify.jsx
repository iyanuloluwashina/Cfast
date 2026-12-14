import React from "react";
import "./CSS/Verify.css";

const Verify = () => {
  return (
    <section className="verify">
      <div className="verify_heading">
        <h1>Verify Your Account</h1>
        <p>
          We have sent a 4-digit code to your
          <br />
          email address
        </p>
      </div>

      <div className="otp_inputs">
        <input type="text" maxLength="1" />
        <input type="text" maxLength="1" />
        <input type="text" maxLength="1" />
        <input type="text" maxLength="1" />
      </div>

      <p className="resend_text">
        Didn't receive any code?
        <a href="#">Resend in 00.45</a>
      </p>

      <button className="verify_btn">Verify Account</button>
    </section>
  );
};

export default Verify;
