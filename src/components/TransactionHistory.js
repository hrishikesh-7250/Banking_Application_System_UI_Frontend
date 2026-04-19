import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getHistory } from '../services/api';

const TransactionHistory = () => {
    const { accNum } = useParams();
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        getHistory(accNum)
            .then(res => setTransactions(res.data))
            .catch(err => console.error("Error fetching history", err));
    }, [accNum]);

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>Statement: <span className="text-primary">{accNum}</span></h3>
                <Link to="/accounts" className="btn btn-secondary btn-sm">Back to List</Link>
            </div>
            
            <div className="table-responsive bg-white rounded shadow-sm">
                <table className="table table-hover mb-0">
                    <thead className="table-dark">
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Reference</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.length > 0 ? transactions.map(tx => (
                            <tr key={tx.id}>
                                <td>{new Date(tx.transactionDate).toLocaleString()}</td>
                                <td>
                                    <span className={`badge rounded-pill ${tx.type === 'DEPOSIT' ? 'bg-success' : 'bg-danger'}`}>
                                        {tx.type}
                                    </span>
                                </td>
                                {/* Changed $ to ₹ below */}
                                <td className="fw-bold">₹{tx.amount}</td>
                                <td>{tx.referenceAccount || '-'}</td>
                                <td className="text-success fw-bold">{tx.status}</td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="text-center py-4">No Transactions Found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionHistory;