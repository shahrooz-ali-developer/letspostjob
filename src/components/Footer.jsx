import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footy-sec mn no-margin">
        <div className="container">
          <ul>
            <li><Link to="/help-center.html">Help Center</Link></li>
            <li><Link to="/about.html">About</Link></li>
            <li><a href="#" title="">Privacy Policy</a></li>
            <li><a href="#" title="">Community Guidelines</a></li>
            <li><a href="#" title="">Cookies Policy</a></li>
            <li><a href="#" title="">Career</a></li>
            <li><Link to="/forum.html">Forum</Link></li>
            <li><a href="#" title="">Language</a></li>
            <li><a href="#" title="">Copyright Policy</a></li>
          </ul>
          <p><img src="/images/copy-icon2.png" alt="" />Copyright 2019</p>
          <img className="fl-rgt" src="/images/logo2.png" alt="" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
