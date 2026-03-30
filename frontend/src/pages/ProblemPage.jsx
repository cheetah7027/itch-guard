import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { problemDetails } from '../data/problemDetails';
import '../index.css';

const ProblemPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const problemText = location.state?.problemText;
  
  if (!problemText) {
    return (
      <div id="main-content" style={{ textAlign: 'center', paddingTop: '10rem' }}>
        <h2>Problem details not found.</h2>
        <button className="btn-action" onClick={() => navigate('/')}>Return to Dashboard</button>
      </div>
    );
  }

  const details = problemDetails[problemText] || problemDetails['default'];
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyBRD = () => {
    const text = `
BRD for: ${problemText}

1. Problem Breakdown:
${details.problemBreakdown}

2. Why It Matters:
${details.whyItMatters}

3. Market Size & Impact:
${details.market.size}
Demand: ${details.market.demand}
Users: ${details.market.users}

4. Business Strategy:
Goals: ${details.business.goals}
KPIs: ${details.business.kpis}
Monetization: ${details.market.monetization}
Go-to-Market: ${details.gtm}
Constraints: ${details.business.constraints}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPRD = async () => {
    setLoadingPdf(true);
    try {
      const element = document.getElementById('prd-content');
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Product_Requirements_Document.pdf');
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF');
    } finally {
      setLoadingPdf(false);
    }
  };

  return (
    <div id="main-content" className="problem-page-container">
      <div style={{ marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: '#0f4cff', cursor: 'pointer', fontSize: '1rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0' }}>
          &larr; Back to Dashboard
        </button>
      </div>

      <div className="page-header" style={{ marginBottom: '3rem' }}>
        <h1 className="page-title" style={{ fontSize: '3rem', textTransform: 'none', letterSpacing: '0', lineHeight: '1.2' }}>{problemText}</h1>
      </div>

      <div className="actions-row">
        <button className="btn-action" onClick={handleCopyBRD}>{copied ? 'Copied BRD!' : 'Copy BRD Content'}</button>
        <button className="btn-action" onClick={handleDownloadPRD} disabled={loadingPdf}>{loadingPdf ? 'Generating PDF...' : 'Download PRD (PDF)'}</button>
      </div>

      <div id="prd-content" style={{ background: '#fff', padding: '3rem', borderRadius: '8px', color: '#1a1a1a', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <h3 className="section-title">Problem Breakdown</h3>
        <p className="section-content">{details.problemBreakdown}</p>

        <h3 className="section-title">Why It Matters</h3>
        <p className="section-content">{details.whyItMatters}</p>

        <h3 className="section-title">Target Users</h3>
        <ul className="section-list">
          <li><strong>Primary:</strong> {details.targetUsers.primary}</li>
          <li><strong>Secondary:</strong> {details.targetUsers.secondary}</li>
          <li><strong>Personas:</strong> {details.targetUsers.personas}</li>
        </ul>

        <h3 className="section-title">Possible Solutions</h3>
        <ul className="section-list">
          {details.solutions.map((sol, i) => <li key={i}>{sol}</li>)}
        </ul>

        <h3 className="section-title">Product Idea</h3>
        <p className="section-content">{details.productIdea}</p>

        <h3 className="section-title">Key Features</h3>
        <ul className="section-list">
          <li><strong>Must Have:</strong> {details.features.mustHave.join(', ')}</li>
          <li><strong>Nice to Have:</strong> {details.features.niceToHave.join(', ')}</li>
        </ul>

        <h3 className="section-title">User Flow</h3>
        <ol className="section-list">
          {details.userFlow.map((step, i) => <li key={i}>{step}</li>)}
        </ol>

        <h3 className="section-title">Market Size & Impact</h3>
        <p className="section-content">{details.market.size}</p>

        <h3 className="section-title">Demand Level</h3>
        <p className="section-content">{details.market.demand}</p>

        <h3 className="section-title">Monetization Potential</h3>
        <p className="section-content">{details.market.monetization}</p>

        <h3 className="section-title">Business Requirements</h3>
        <ul className="section-list">
          <li><strong>Goals:</strong> {details.business.goals}</li>
          <li><strong>KPIs:</strong> {details.business.kpis}</li>
          <li><strong>Constraints:</strong> {details.business.constraints}</li>
        </ul>

        <h3 className="section-title">Go-To-Market Strategy</h3>
        <p className="section-content">{details.gtm}</p>
      </div>
    </div>
  );
};

export default ProblemPage;
