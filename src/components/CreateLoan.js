import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createLoan } from '../services/api';

const CreateLoan = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [loan, setLoan] = useState({
        customerId: '',
        fullName: '',
        loanType: '',
        loanAmount: '',
        interestRate: '',
        tenureMonths: '6',
        status: 'PENDING', // Default status
        emiAmount: 0
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (location.state) {
            setLoan(prev => ({
                ...prev,
                customerId: location.state.customerId || '', 
                fullName: location.state.fullName || '' 
            }));
        }
    }, [location.state]);

    useEffect(() => {
        const P = parseFloat(loan.loanAmount);
        const R = parseFloat(loan.interestRate) / 12 / 100;
        const N = parseInt(loan.tenureMonths);

        if (P >= 1000 && R > 0 && N >= 6) {
            const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
            setLoan(prev => ({ ...prev, emiAmount: emi.toFixed(2) }));
        }
    }, [loan.loanAmount, loan.interestRate, loan.tenureMonths]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoan(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload = {
                customerId: Number(loan.customerId),
                fullName: String(loan.fullName),
                amount: Number(loan.loanAmount),
                interestRate: Number(loan.interestRate), 
                tenure: Number(loan.tenureMonths),
                status: loan.status // Added status to payload
            };

            console.log("Submitting to Backend:", payload);

            await createLoan(payload);
            alert("✅ Loan Application Submitted Successfully!");
            navigate('/loans'); 
        } catch (error) {
            const errorDetails = error.response?.data;
            console.error("Submission Error:", errorDetails);

            let message = "Validation Failed.";
            if (errorDetails?.errors) {
                message = Object.entries(errorDetails.errors)
                    .map(([field, msg]) => `${field}: ${msg}`)
                    .join("\n");
            } else {
                message = errorDetails?.message || "Check your inputs (Min Amount: 1000, Min Tenure: 6)";
            }

            alert(`❌ Error:\n${message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm border-0 rounded-3">
                <div className="card-header bg-dark text-white p-3">
                    <h5 className="mb-0">Apply for New Loan</h5>
                </div>
                <div className="card-body bg-light p-4">
                    <form onSubmit={handleSubmit}>
                        {/* Customer Info Row */}
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Customer ID</label>
                                <input type="text" className="form-control bg-white" value={loan.customerId} readOnly />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Full Name</label>
                                <input type="text" className="form-control bg-white" value={loan.fullName} readOnly />
                            </div>
                        </div>

                        {/* Loan Details Row */}
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Loan Type</label>
                                <select className="form-select" name="loanType" value={loan.loanType} onChange={handleChange} required>
                                    <option value="">-- Select Category --</option>
                                    <option value="Home Loan">Home Loan</option>
                                    <option value="Personal Loan">Personal Loan</option>
                                    <option value="Car Loan">Car Loan</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Loan Amount (Min: ₹1000)</label>
                                <input type="number" name="loanAmount" className="form-control" value={loan.loanAmount} onChange={handleChange} required />
                            </div>
                        </div>

                        {/* Terms and Status Row */}
                        <div className="row mb-3">
                            <div className="col-md-4">
                                <label className="form-label fw-bold">Interest Rate (%)</label>
                                <input type="number" step="0.1" name="interestRate" className="form-control" value={loan.interestRate} onChange={handleChange} required />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label fw-bold">Tenure (Min: 6 Months)</label>
                                <input type="number" name="tenureMonths" className="form-control" value={loan.tenureMonths} onChange={handleChange} required />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label fw-bold">Application Status</label>
                                <select className="form-select fw-bold text-primary" name="status" value={loan.status} onChange={handleChange} required>
                                    <option value="PENDING">PENDING</option>
                                    <option value="APPROVED">APPROVED</option>
                                    <option value="REJECTED">REJECTED</option>
                                </select>
                            </div>
                        </div>

                        {/* EMI Display */}
                        <div className="row mb-3">
                            <div className="col-md-12">
                                <label className="form-label fw-bold text-primary">Monthly EMI Estimate</label>
                                <div className="form-control bg-white text-primary fw-bold fs-5">₹ {loan.emiAmount}</div>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between mt-4">
                            <button type="button" className="btn btn-secondary px-4" onClick={() => navigate(-1)}>Back</button>
                            <button type="submit" className="btn btn-success px-5 fw-bold shadow-sm" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "SUBMIT APPLICATION"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateLoan;