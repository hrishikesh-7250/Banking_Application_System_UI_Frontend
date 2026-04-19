import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import AccountList from "./components/AccountList";
import CreateAccount from "./components/CreateAccount";
import TransactionForm from "./components/TransactionForm"; 
import TransactionHistory from "./components/TransactionHistory";
import CustomerRegistration from "./components/CustomerRegistration";
import CustomerList from "./components/CustomerList";
import CustomerDetails from "./components/CustomerDetails";
import CreateLoan from "./components/CreateLoan"; // New Import
import LoanList from "./components/LoanList";     // New Import

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      <div style={{ minHeight: '85vh' }}>
        <Routes>
          {/* General Routes */}
          <Route path="/" element={<Home />} />
          
          {/* Customer Management Routes */}
          <Route path="/register" element={<CustomerRegistration />} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customer-details/:id" element={<CustomerDetails />} />

          {/* Account Management Routes */}
          <Route path="/accounts" element={<AccountList />} />
          <Route path="/create" element={<CreateAccount />} />
          
          {/* Transaction Routes */}
          <Route path="/transact/:accNum" element={<TransactionForm />} />
          <Route path="/history/:accNum" element={<TransactionHistory />} />

          {/* Loan Management Routes - NEW */}
          <Route path="/loans" element={<LoanList />} />
          <Route path="/apply-loan" element={<CreateLoan />} />

          {/* Catch-all for 404 */}
          <Route path="*" element={<div className="container mt-5 text-center"><h3>404 - Page Not Found</h3></div>} />
        </Routes>
      </div>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;