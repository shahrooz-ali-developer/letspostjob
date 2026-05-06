import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer'; // Import Footer
import PostProjectPopup from './components/PostProjectPopup';
import PostJobPopup from './components/PostJobPopup';
import Chatbox from './components/Chatbox';
import Home from './pages/Home';
import About from './pages/About';
import Companies from './pages/Companies';
import CompanyProfile from './pages/CompanyProfile';
import Forum from './pages/Forum';
import HelpCenter from './pages/HelpCenter';
import Jobs from './pages/Jobs';
import Messages from './pages/Messages';
import MyProfileFeed from './pages/MyProfileFeed';
import MyProfile from './pages/MyProfile';
import ProfileAccountSetting from './pages/ProfileAccountSetting';
import Profiles from './pages/Profiles';
import Projects from './pages/Projects';
import SignIn from './pages/SignIn';
import UserProfile from './pages/UserProfile';


function App() {
  return (
    <div className="wrapper">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about.html" element={<About />} />
          <Route path="/companies.html" element={<Companies />} />
          <Route path="/company-profile.html" element={<CompanyProfile />} />
          <Route path="/forum.html" element={<Forum />} />
          <Route path="/help-center.html" element={<HelpCenter />} />
          <Route path="/jobs.html" element={<Jobs />} />
          <Route path="/messages.html" element={<Messages />} />
          <Route path="/my-profile-feed.html" element={<MyProfileFeed />} />
          <Route path="/my-profile.html" element={<MyProfile />} />
          <Route path="/profile-account-setting.html" element={<ProfileAccountSetting />} />
          <Route path="/profiles.html" element={<Profiles />} />
          <Route path="/projects.html" element={<Projects />} />
          <Route path="/sign-in.html" element={<SignIn />} />
          <Route path="/user-profile.html" element={<UserProfile />} />
        </Routes>
      </main>
      <PostProjectPopup />
      <PostJobPopup />
      <Chatbox />
      <Footer />
    </div>
  );
}

export default App;