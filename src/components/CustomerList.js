import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCustomers, searchCustomerByName } from '../services/api';

const CustomerList = () => {
    const [customers, setCustomers] = useState([]); 
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCustomers();
    }, []);

   const fetchCustomers = async () => {
    try {
        setLoading(true);
        const data = await getAllCustomers(); // ✅ already returns array directly
        setCustomers(data || []);             // ✅ no .data needed
        setLoading(false);
    } catch (error) {
        setError("Failed to load customers. Ensure Backend is running on port 8083.");
        setLoading(false);
    }
};

const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim().length > 1) {
        try {
            const data = await searchCustomerByName(value); // ✅ already returns array directly
            setCustomers(data || []);                        // ✅ no .data needed
        } catch (err) {
            console.error("Search failed", err);
        }
    } else if (value.length === 0) {
        fetchCustomers(); 
    }
};

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Bank Customers</h2>
                <button className="btn btn-primary" onClick={() => navigate('/register')}>
                    + Add Customer
                </button>
            </div>

            <input 
                type="text" 
                className="form-control mb-4 shadow-sm" 
                placeholder="Search by name..." 
                value={searchTerm}
                onChange={handleSearch}
            />

            <div className="card shadow-sm border-0">
                <table className="table align-middle mb-0">
                    <thead className="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>PAN</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((c) => (
                            // Use c.id or c.customerId based on your @Entity field name
                            <tr key={c.id || c.customerId}>
                                <td>{c.id || c.customerId}</td>
                                <td>{c.fullName}</td>
                                <td>{c.panNumber}</td>
                                <td className="text-center">
                                    <button 
                                        className="btn btn-sm btn-outline-info me-2"
                                        onClick={() => navigate(`/customer-details/${c.id || c.customerId}`)}
                                    >
                                        Profile
                                    </button>
                                    <button 
                                        className="btn btn-sm btn-warning"
                                        onClick={() => navigate('/apply-loan', { state: { customerId: c.id || c.customerId, fullName: c.fullName }})}
                                    >
                                        Loan
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {customers.length === 0 && !loading && (
                    <div className="text-center p-5 text-muted">No records found.</div>
                )}
            </div>
        </div>
    );
};

export default CustomerList;