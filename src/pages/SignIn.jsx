import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SignIn = () => {

  // -------------------------
  // STATE FOR LOGIN
  // -------------------------
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // -------------------------
  // STATE FOR SIGNUP
  // -------------------------
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPassword2, setSignupPassword2] = useState("");

  // ---------------------------------
  // LOGIN API
  // ---------------------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://hemo.codifyingtech.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("token_type", data.token_type);

        alert("Login successful!");
        window.location.href = "/dashboard";
      } else {
        alert(data.message || "Login failed");
      }

    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  // ---------------------------------
  // REGISTER API
  // ---------------------------------
  const handleRegister = async (e) => {
    e.preventDefault();

    if (signupPassword !== signupPassword2) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("https://hemo.codifyingtech.com/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          email: signupEmail,
          password: signupPassword,
          password_confirmation: signupPassword2,
          role_name: "nurse1" // use valid role
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful!");
        window.location.href = "/login";
      } else {
        alert(data.message || "Signup failed");
      }

    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="sign-in-page">
      <div className="signin-popup">
        <div className="signin-pop">
          <div className="row">

            {/* LEFT IMAGE SIDE */}
            <div className="col-lg-6">
              <div className="cmp-info">
                <div className="cm-logo">
                  <img src="/images/cm-logo.png" alt="" />
                  <p>Workwise is a global freelancing platform ...</p>
                </div>
                <img src="/images/cm-main-img.png" alt="" />
              </div>
            </div>

            {/* RIGHT LOGIN/SIGNUP SIDE */}
            <div className="col-lg-6">
              <div className="login-sec">
                <ul className="sign-control">
                  <li data-tab="tab-1" className="current"><a>Sign in</a></li>
                  <li data-tab="tab-2"><a>Sign up</a></li>
                </ul>

                {/* ---------------- LOGIN TAB ---------------- */}
                <div className="sign_in_sec current" id="tab-1">
                  <h3>Sign in</h3>

                  <form onSubmit={handleLogin}>
                    <div className="row">
                      <div className="col-lg-12 no-pdd">
                        <div className="sn-field">
                          <input
                            type="text"
                            placeholder="Email"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                          />
                          <i className="la la-user"></i>
                        </div>
                      </div>

                      <div className="col-lg-12 no-pdd">
                        <div className="sn-field">
                          <input
                            type="password"
                            placeholder="Password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                          />
                          <i className="la la-lock"></i>
                        </div>
                      </div>

                      <div className="col-lg-12 no-pdd">
                        <button type="submit">Sign in</button>
                      </div>
                    </div>
                  </form>
                </div>

                {/* ---------------- SIGNUP TAB ---------------- */}
                <div className="sign_in_sec" id="tab-2">
                  <h3>Sign Up</h3>

                  <form onSubmit={handleRegister}>
                    <div className="row">

                      <div className="col-lg-12 no-pdd">
                        <div className="sn-field">
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                          <i className="la la-user"></i>
                        </div>
                      </div>

                      <div className="col-lg-12 no-pdd">
                        <div className="sn-field">
                          <input
                            type="text"
                            placeholder="Email"
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                          />
                          <i className="la la-envelope"></i>
                        </div>
                      </div>

                      <div className="col-lg-12 no-pdd">
                        <div className="sn-field">
                          <input
                            type="password"
                            placeholder="Password"
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                          />
                          <i className="la la-lock"></i>
                        </div>
                      </div>

                      <div className="col-lg-12 no-pdd">
                        <div className="sn-field">
                          <input
                            type="password"
                            placeholder="Repeat Password"
                            value={signupPassword2}
                            onChange={(e) => setSignupPassword2(e.target.value)}
                          />
                          <i className="la la-lock"></i>
                        </div>
                      </div>

                      <div className="col-lg-12 no-pdd">
                        <button type="submit">Get Started</button>
                      </div>

                    </div>
                  </form>

                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footy-sec">
        <div className="container">
          <ul>
            <li><Link to="/help-center.html">Help Center</Link></li>
            <li><Link to="/about.html">About</Link></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
          <p><img src="/images/copy-icon.png" alt="" />Copyright 2019</p>
        </div>
      </div>

    </div>
  );
};

export default SignIn;
