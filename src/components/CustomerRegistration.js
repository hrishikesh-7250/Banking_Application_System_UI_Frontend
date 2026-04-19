import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCustomer } from '../services/api';

const CustomerRegistration = () => {
    const [customer, setCustomer] = useState({ 
        fullName: '', 
        dateOfBirth: '', 
        address: '', 
        panNumber: '', 
        adharNumber: '', 
        mobileNumber: '', 
        email: '' 
    });
    
    const [uiError, setUiError] = useState(""); 
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUiError(""); 
        const { name, value } = e.target;
        // Auto-capitalize PAN and remove spaces from Aadhar
        let finalValue = value;
        if (name === "panNumber") finalValue = value.toUpperCase();
        if (name === "adharNumber") finalValue = value.replace(/\s/g, "");

        setCustomer({ ...customer, [name]: finalValue });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setUiError("");
    setLoading(true);

    try {
        console.log("Submitting Customer Data:", customer);
        const savedData = await createCustomer(customer); // ✅ now returns data directly
        
        alert("✅ Customer Registered successfully!");

        navigate('/create', { 
            state: { 
                customerId: savedData.customerId,
                fullName: savedData.fullName,
                email: savedData.email,
                mobileNumber: savedData.mobileNumber
            } 
        });

    } catch (error) {
        console.error("API Error Object:", error);
        
        if (!error.response) {
            setUiError("❌ Connection Failed. Check if Backend is running on Port 8083.");
        } else {
            const status = error.response.status;
            const serverMessage = error.response.data?.message || error.response.data || "";

            if (status === 409 || (typeof serverMessage === 'string' && serverMessage.includes("already exists"))) {
                setUiError("❌ Error: A customer with this PAN or Aadhar is already registered.");
            } else if (status === 400) {
                setUiError(`❌ Validation Error: ${serverMessage}`);
            } else {
                setUiError(`❌ Server Error ${status}: ${serverMessage || "Registration Failed"}`);
            }
        }
        window.scrollTo(0, 0);
    } finally {
        setLoading(false);
    }
};
    return (
        <div className="container mt-4 mb-5" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-6">
                    
                    {uiError && (
                        <div className="alert alert-danger py-2 shadow-sm border-0 small text-center fw-bold">
                            {uiError}
                        </div>
                    )}

                    <div className="card border-0 shadow p-3 rounded-4 bg-white">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="bg-primary rounded-circle p-2 text-white me-3" style={{width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <i className="bi bi-person-plus-fill"></i>
                                </div>
                                <div>
                                    <h4 className="card-title mb-0 fw-bold">New Customer</h4>
                                    <p className="small text-muted mb-0">Identity & Contact Details</p>
                                </div>
                            </div>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label small fw-bold text-secondary">Full Name</label>
                                        <input 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            name="fullName" 
                                            value={customer.fullName}
                                            placeholder="Enter Full Name"
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>

                                    <div className="col-md-12">
                                        <label className="form-label small fw-bold text-secondary">Email Address</label>
                                        <input 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            type="email" 
                                            name="email" 
                                            value={customer.email}
                                            placeholder="email@example.com"
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary">Date of Birth</label>
                                        <input 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            type="date" 
                                            name="dateOfBirth" 
                                            value={customer.dateOfBirth}
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary">Mobile No.</label>
                                        <input 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            name="mobileNumber" 
                                            value={customer.mobileNumber}
                                            placeholder="10 Digits"
                                            maxLength="10"
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary">PAN Number</label>
                                        <input 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            name="panNumber" 
                                            value={customer.panNumber}
                                            placeholder="ABCDE1234F"
                                            maxLength="10"
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary">Aadhar Number</label>
                                        <input 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            name="adharNumber" 
                                            value={customer.adharNumber}
                                            placeholder="12 Digits"
                                            maxLength="12"
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label small fw-bold text-secondary">Residential Address</label>
                                        <textarea 
                                            className="form-control form-control-sm shadow-none bg-light border-0" 
                                            name="address" 
                                            value={customer.address}
                                            rows="2"
                                            placeholder="Full Address"
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary btn-sm w-100 py-2 rounded-3 fw-bold shadow-sm"
                                        disabled={loading}
                                    >
                                        {loading ? "PROCESSING..." : "REGISTER & PROCEED"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    
                    <p className="text-center mt-3 small text-muted">
                        Already have a customer ID? <span className="text-primary fw-bold" style={{cursor: 'pointer'}} onClick={() => navigate('/create')}>Create Account Only</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CustomerRegistration;