import React from 'react';
import { useLoan } from '../context/LoanContext';

const LoanList = () => {
  const { loans } = useLoan();

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'status-pending';
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Loan List</h1>
      {loans.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <p className="empty-state-text">No loans available</p>
        </div>
      ) : (
        <div className="loan-grid">
          {loans.map(loan => (
            <div key={loan.id} className="loan-card">
              <div className="loan-name">{loan.name}</div>
              <div className="loan-amount">Rs.{Number(loan.amount).toLocaleString()}</div>
              <span className={`loan-status ${getStatusClass(loan.status)}`}>
                {loan.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LoanList;