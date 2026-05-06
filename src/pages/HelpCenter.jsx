import React from 'react';
import { Link } from 'react-router-dom';

const HelpCenter = () => {
  return (
    <main>
      <div className="main-section">
        <div className="container">
          <div className="main-section-data">
            <div className="row">
              <div className="col-lg-3 col-md-12">
                <div className="filter-secs">
                  <div className="filter-heading">
                    <h3>Home</h3>
                  </div>
                  <div className="paddy help-paddy">
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <div className="dropdown">
                          <a href="#" className="dropdown-toggle" data-toggle="dropdown">Getting Started</a>
                          <div className="dropdown-menu">
                            <a href="#" className="dropdown-item top--1 ">Searching of Workwise</a>
                            <a href="#" className="dropdown-item">Email from Workwise</a>
                            <a href="#" className="dropdown-item">Managing Your Feed</a>
                            <a href="#" className="dropdown-item">Post a Job</a>
                            <a href="#" className="dropdown-item">Post a Project</a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <div className="dropdown">
                          <a href="#" className="dropdown-toggle" data-toggle="dropdown">Manage Your Account</a>
                          <div className="dropdown-menu">
                            <a href="#" className="dropdown-item top--1 ">Account Access</a>
                            <a href="#" className="dropdown-item">Account Setting</a>
                            <a href="#" className="dropdown-item">Privacy</a>
                            <a href="#" className="dropdown-item">Notification</a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <div className="dropdown">
                          <a href="#" className="dropdown-toggle" data-toggle="dropdown">Build Your Profile</a>
                          <div className="dropdown-menu">
                            <a href="#" className="dropdown-item top--1 ">Build User Profile</a>
                            <a href="#" className="dropdown-item">Build Company Profile</a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <a href="#">Work with Clients</a>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <a href="#">Get Paid</a>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <a href="#">Discovering Peoples</a>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl filter--tt2">
                        <a href="#">Billiing & Payments</a>
                      </div>
                    </div>
                    <div className="filter-dd">
                      <div className="filter-ttl accountnone filter--tt2">
                        <a href="#">Reset Your Account</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-9 col-md-12">
                <div className="helpforum">
                  <div className="row">
                    <div className="col-lg-9 col-md-12">
                      <h3>Visit Our Help Forum</h3>
                      <p>View, ask, or answer questions about using LinkedIn. Our moderators and community can help!</p>
                    </div>
                    <div className="col-lg-3 col-md-12">
                      <Link to="/forum.html">Visit Help Forum</Link>
                    </div>
                  </div>
                </div>
                <div className="actions">
                  <div className="actionstitle">
                    <h3><img src="/images/resources/icon1.png" alt="image" /> Popular Actions</h3>
                    <hr />
                  </div>
                  <div className="actionstext">
                    <div className="row">
                      <div className="col-md-6 col-sm-12">
                        <a href="#">Change or add email address</a>
                        <a href="#">Reset your password</a>
                        <a href="#">Close your account</a>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <a href="#">Manage emails you get from Workwise</a>
                        <a href="#">Get Paid</a>
                        <a href="#">Build Your Profiles</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="actions">
                  <div className="actionstitle">
                    <h3><img src="/images/resources/icon2.png" alt="image" /> Suggested for you</h3>
                    <hr />
                  </div>
                  <div className="actionstext">
                    <div className="row">
                      <div className="col-12">
                        <a href="#">Workwise Homepage - FAQ</a>
                        <hr />
                        <a href="#">Workwise Public Profile Visibility</a>
                        <hr />
                        <a href="#">Editing Your Profile</a>
                        <hr />
                        <a href="#">Merging or Closing Duplicate Accounts on LinkedIn</a>
                        <hr />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="helpform">
                  <img src="/images/resources/formicon.png" alt="image" />
                  <h3>Help Forum</h3>
                  <p>Have questions? LinkedIn knowledge you want<br /> to share? Head over to the </p>
                  <Link to="/forum.html">Workwise Help Forum</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default HelpCenter;