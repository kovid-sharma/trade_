import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Upload from './components/Upload';
import List from './components/List';
import ViewReport from './components/ViewReport';

function App() {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('tradeReports');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tradeReports', JSON.stringify(reports));
  }, [reports]);

  const addReport = (report) => {
    const newReport = {
      id: Date.now(),
      ...report,
      createdAt: new Date().toISOString()
    };
    setReports([newReport, ...reports]);
    return newReport.id;
  };

  const updateReport = (id, updatedData) => {
    setReports(reports.map(report => 
      report.id === id ? { ...report, ...updatedData } : report
    ));
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/upload" 
              element={<Upload addReport={addReport} />} 
            />
            <Route 
              path="/list" 
              element={<List reports={reports} />} 
            />
            <Route 
              path="/report/:id" 
              element={<ViewReport reports={reports} updateReport={updateReport} />} 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function Header() {
  const navigate = useNavigate();
  
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo" onClick={() => navigate('/')}>
          Trade Analysis Tool
        </h1>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/upload" className="nav-link">Upload</Link>
          <Link to="/list" className="nav-link">Reports</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>AI to Power your Trading</p>
    </footer>
  );
}

export default App;

