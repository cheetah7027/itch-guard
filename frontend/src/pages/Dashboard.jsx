import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProblemCard from '../components/ProblemCard';
import '../index.css';

const Dashboard = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5001/api/problems');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setProblems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProblems();
  }, []);

  const getCardLayout = (index) => {
    switch (index) {
      case 0: return { theme: 'theme-white', span: 'card-span-2' };
      case 1: return { theme: 'theme-blue', span: 'card-span-2' };
      case 2: return { theme: 'theme-blue', span: 'card-span-1' };
      case 3: return { theme: 'theme-white', span: 'card-span-1' };
      case 4: return { theme: 'theme-dark', span: 'card-span-1' };
      case 5: return { theme: 'theme-blue', span: 'card-span-1' };
      case 6: return { theme: 'theme-dark', span: 'card-span-1' };
      case 7: return { theme: 'theme-blue', span: 'card-span-1' };
      case 8: return { theme: 'theme-white', span: 'card-span-1' };
      case 9: return { theme: 'theme-dark', span: 'card-span-1' };
      default: 
        const themes = ['theme-white', 'theme-blue', 'theme-dark'];
        return { theme: themes[index % 3], span: 'card-span-1' };
    }
  };

  return (
    <div id="main-content">
      <h1 className="page-title">TOP 10 PROBLEMS</h1>
      <div className="problems-grid">
        {loading && <div style={{gridColumn: '1/-1'}}>Loading problems...</div>}
        {error && <div style={{gridColumn: '1/-1', color: 'red'}}>Error: {error}</div>}
        {!loading && !error && problems.length === 0 && (
           <div style={{gridColumn: '1/-1'}}>No problems found. Start the scraper!</div>
        )}
        {!loading && !error && problems.map((item, index) => {
          const layout = getCardLayout(index);
          return (
            <ProblemCard 
              key={index}
              problem={item.problem}
              category={item.category}
              theme={layout.theme}
              span={layout.span}
              onClick={() => {
                navigate(`/problem/${index}`, { state: { problemText: item.problem } });
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
