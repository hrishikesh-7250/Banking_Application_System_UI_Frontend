import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { deposit, withdraw, transfer } from '../services/api';

const TransactionForm = () => {
    const { accNum } = useParams(); // Auto-fetches account number from URL
    const navigate = useNavigate();
    
    const [type, setType] = useState('DEPOSIT');
    const [amount, setAmount] = useState('');
    const [targetAcc, setTargetAcc] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { 
            accountNumber: accNum, 
            amount: parseFloat(amount),
            referenceAccount: targetAcc 
        };

        try {
            if (type === 'DEPOSIT') await deposit(payload);
            else if (type === 'WITHDRAW') await withdraw(payload);
            else if (type === 'TRANSFER') await transfer(payload);

            alert("Transaction Successful!");
            navigate(`/history/${accNum}`);
        } catch (error) {
            alert("Transaction Failed: " + (error.response?.data || "Server Error"));
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm border-0 mx-auto" style={{ maxWidth: '500px' }}>
                <div className="card-header bg-primary text-white text-center py-3">
                    <h4 className="mb-0">New Transaction</h4>
                    <p className="mb-0 small">Source Account: <strong>{accNum}</strong></p>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Select Type</label>
                            <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                                <option value="DEPOSIT">Deposit</option>
                                <option value="WITHDRAW">Withdraw</option>
                                <option value="TRANSFER">Transfer</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-bold">Amount</label>
                            <input type="number" className="form-control" placeholder="Enter amount" 
                                   value={amount} onChange={(e) => setAmount(e.target.value)} required />
                        </div>

                        {type === 'TRANSFER' && (
                            <div className="mb-3">
                                <label className="form-label fw-bold">Recipient Account Number</label>
                                <input type="text" className="form-control" placeholder="Target Account"
                                       value={targetAcc} onChange={(e) => setTargetAcc(e.target.value)} required />
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary w-100 py-2 mt-3 fw-bold">
                            Submit Transaction
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TransactionForm;