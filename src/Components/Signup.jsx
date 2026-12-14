import React from "react";
import "./CSS/Signup.css";

const Signup = () => {
  return (
    <section className="signup">
      <div className="signup_heading">
        <h1>Create Your Account</h1>
        <p>Discover More. Buy Better. Sell Smarter.</p>
      </div>

      <form>
        <div className="input_group">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your Full name" />
        </div>

        <div className="input_group">
          <label>Email</label>
          <input type="email" placeholder="Enter your Email" />
        </div>

        <div className="input_group">
          <label>Password</label>
          <div className="password_input">
            <input type="password" placeholder="Enter your password" />
            <span>◉</span>
          </div>
        </div>

        <p className="password_info">
          Min.8 characters with one number and one special character
        </p>

        <button type="submit">Create Account</button>
      </form>

      <div className="or_text">
        <span></span>
        <p>or continue with</p>
        <span></span>
      </div>

      <div className="social_login">
        <div>
          <h2>●</h2>
          <p>Apple</p>
        </div>

        <div>
          <h2 className="google">G</h2>
          <p>Google</p>
        </div>
      </div>

      <p className="login_text">
        Already have an account? <a href="#">Log in</a>
      </p>
    </section>
  );
};

export default Signup;
