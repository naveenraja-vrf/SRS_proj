import React, { useState } from 'react';
import { useLoan } from '../context/LoanContext';

const AddLoan = () => {
  const { addLoan } = useLoan();
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    status: 'Pending'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.amount) {
      addLoan(formData);
      setFormData({ name: '', amount: '', status: 'Pending' });
    }
  };

  return (
    <div className="page-container">
      <h2 className="page-title">Add New Loan</h2>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Loan Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <input
              type="number"
              placeholder="Loan Amount"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              className="form-select"
            >
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Add Loan</button>
        </form>
      </div>
    </div>
  );
};

export default AddLoan;