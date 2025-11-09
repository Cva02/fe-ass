import React from 'react';
import './index.css';
import LeftSidebar from './components/LeftSidebar';
import MiddleContent from './components/MiddleContent';
import RightSidebar from './components/RightSidebar';


export default function App() {
  return (
    <div className="page-root">
      <div className="container">
        <LeftSidebar />
        <MiddleContent />
        <RightSidebar />
      </div>
    </div>
  );
}
