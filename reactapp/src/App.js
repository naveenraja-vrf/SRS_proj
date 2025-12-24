import React from 'react';
import { Route, Switch, Link } from 'react-router-dom';
import { LoanProvider } from './context/LoanContext';
import LoanList from './components/LoanList';
import AddLoan from './components/AddLoan';
import './App.css';

function App() {
  return (
    <LoanProvider>
      <div className="app-container">
        <nav className="navbar">
          <div className="nav-container">
            <ul className="nav-list">
              <li><Link to="/" className="nav-link">Loan List</Link></li>
              <li><Link to="/add" className="nav-link">Add Loan</Link></li>
            </ul>
          </div>
        </nav>
        <main className="main-content">
          <Switch>
            <Route exact path="/" component={LoanList} />
            <Route path="/add" component={AddLoan} />
          </Switch>
        </main>
      </div>
    </LoanProvider>
  );
}

export default App;