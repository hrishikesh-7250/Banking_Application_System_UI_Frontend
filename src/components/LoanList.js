import React, { useEffect, useState } from 'react';
import { getAllLoans, deleteLoan } from '../services/api';

const LoanList = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLoans();
    }, []);

    const loadLoans = async () => {
        try {
            setLoading(true);
            const res = await getAllLoans();
            setLoans(res.data || []);
        } catch (error) {
            console.error("Error fetching loans:", error);
            alert("Failed to load loans from server.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this loan application?")) {
            try {
                await deleteLoan(id);
                alert("Loan deleted successfully!");
                loadLoans(); 
            } catch (error) {
                alert("Failed to delete loan.");
            }
        }
    };

    // Helper function to decide badge color
    const getStatusBadge = (status) => {
        switch (status?.toUpperCase()) {
            case 'APPROVED': return 'bg-success';
            case 'REJECTED': return 'bg-danger';
            case 'PENDING': return 'bg-warning text-dark';
            default: return 'bg-secondary';
        }
    };

    if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Loan Applications List</h5>
                    <button className="btn btn-outline-light btn-sm" onClick={loadLoans}>Refresh List</button>
                </div>
                <div className="card-body p-0">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-3">Loan ID</th>
                                <th>Holder Name</th>
                                <th>Amount (₹)</th>
                                <th>Status</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loans.map((loan) => (
                                <tr key={loan.loanId}>
                                    <td className="ps-3">{loan.loanId}</td>
                                    <td>{loan.fullName}</td>
                                    <td>₹{loan.amount?.toLocaleString()}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(loan.status)}`}>
                                            {loan.status || 'UNKNOWN'}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(loan.loanId)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default LoanList;