import React from 'react';
import LeftSidebar from '../components/LeftSidebar';
import MainContent from '../components/MainContent';
import RightSidebar from '../components/RightSidebar';

const Home = () => {
  return (
    <main>
      <div className="main-section">
        <div className="container">
          <div className="main-section-data">
            <div className="row">
              <LeftSidebar />
              <MainContent />
              <RightSidebar />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
