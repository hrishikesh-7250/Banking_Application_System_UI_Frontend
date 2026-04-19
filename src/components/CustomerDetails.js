import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCustomerById, getAccountsByCustomer, getHistory, getAllLoans } from '../services/api';

const CustomerDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [report, setReport] = useState({
        customer: null, accounts: [], loans: [], transactions: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                const [customerData, accountsData, allLoans] = await Promise.all([
                    getCustomerById(id),
                    getAccountsByCustomer(id),
                    getAllLoans()
                ]);

                // ✅ AccountDTO fields: accountNumber, accountType, balance,
                //    accountHolderName, customerId, email, mobileNumber
                const customerAccounts = Array.isArray(accountsData)
                    ? accountsData
                    : (accountsData ? [accountsData] : []);

                // ✅ Loan.java fields: loanId, customerId, fullName,
                //    loanType, amount, interestRate, tenure, status
                const customerLoans = Array.isArray(allLoans)
                    ? allLoans.filter(loan => String(loan.customerId) === String(id))
                    : [];

                // ✅ Fetch transactions using accountNumber from AccountDTO
                let transactionsList = [];
                if (customerAccounts.length > 0) {
                    const accNum = customerAccounts[0].accountNumber; // exact field from AccountDTO
                    if (accNum) {
                        try {
                            const txData = await getHistory(accNum);
                            transactionsList = Array.isArray(txData) ? txData : [];
                        } catch (txErr) {
                            console.error("Transaction fetch failed:", txErr);
                        }
                    }
                }

                setReport({
                    customer: customerData,
                    accounts: customerAccounts,
                    loans: customerLoans,
                    transactions: transactionsList
                });

            } catch (err) {
                console.error("Fetch Error:", err);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchAllData();
    }, [id]);

    // Initials from name
    const getInitials = (name) => {
        if (!name) return '??';
        return name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    };

    // Total balance from all accounts
    const totalBalance = report.accounts.reduce(
        (sum, acc) => sum + Number(acc.balance || 0), 0
    );

    // Account type badge color
    const accTypeColor = (type) => {
        if (!type) return { bg: '#dbeafe', color: '#1d4ed8', border: '#93c5fd' };
        const t = type.toUpperCase();
        if (t === 'SAVINGS') return { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' };
        if (t === 'CURRENT') return { bg: '#dbeafe', color: '#1d4ed8', border: '#93c5fd' };
        if (t === 'SALARY')  return { bg: '#fef9c3', color: '#854d0e', border: '#fde047' };
        if (t === 'FIXED')   return { bg: '#ede9fe', color: '#5b21b6', border: '#c4b5fd' };
        return { bg: '#f0f6ff', color: '#1a3c6e', border: '#bfdbfe' };
    };

    // Loan type badge color
    const loanTypeColor = (type) => {
        if (!type) return { bg: '#f0f6ff', color: '#1a3c6e', border: '#bfdbfe' };
        const t = type.toLowerCase();
        if (t.includes('home'))     return { bg: '#fff3cd', color: '#856404', border: '#ffc107' };
        if (t.includes('personal')) return { bg: '#cff4fc', color: '#055160', border: '#0dcaf0' };
        if (t.includes('car'))      return { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' };
        return { bg: '#f0f6ff', color: '#1a3c6e', border: '#bfdbfe' };
    };

    // Status badge color
    const statusColor = (status) => {
        if (status === 'APPROVED') return { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' };
        if (status === 'REJECTED') return { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' };
        return { bg: '#fef9c3', color: '#854d0e', border: '#fde047' }; // PENDING
    };

    if (loading) return (
        <div className="d-flex flex-column justify-content-center align-items-center vh-100"
             style={{ backgroundColor: '#eaf1fb' }}>
            <div className="spinner-border text-primary" style={{ width: 48, height: 48 }}></div>
            <p className="fw-semibold mt-3" style={{ color: '#1a3c6e' }}>
                Loading customer profile...
            </p>
        </div>
    );

    // ✅ Exact fields from Customer.java (camelCase)
    const c        = report.customer;
    const fullName = c?.fullName     || 'Unknown';
    const email    = c?.email        || 'N/A';
    const mobile   = c?.mobileNumber || 'N/A';
    const pan      = c?.panNumber    || 'N/A';
    const aadhar   = c?.adharNumber  || 'N/A';
    const dob      = c?.dateOfBirth  || 'N/A';
    const address  = c?.address      || 'N/A';
    const custId   = c?.customerId   || id;

    return (
        <div className="min-vh-100 py-4" style={{ backgroundColor: '#eaf1fb' }}>
            <div className="container" style={{ maxWidth: 960 }}>

                {/* ── TOP BAR ── */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1" style={{ color: '#0d2d5e', fontSize: 24 }}>
                            Customer 360° View
                        </h4>
                        <p className="mb-0" style={{ color: '#4a6fa5', fontSize: 13 }}>
                            Profile · Accounts · Loans · Transactions
                        </p>
                    </div>
                    <button
                        className="btn fw-semibold rounded-pill px-4"
                        style={{ backgroundColor: '#0d2d5e', color: '#fff', fontSize: 14 }}
                        onClick={() => navigate(-1)}
                    >
                        ← Back
                    </button>
                </div>

                {/* ── PROFILE CARD ── */}
                <div className="card border-0 shadow rounded-4 mb-3 overflow-hidden">
                    <div className="py-2 px-4" style={{ backgroundColor: '#0d2d5e' }}>
                        <span className="fw-bold text-white text-uppercase"
                              style={{ fontSize: 12, letterSpacing: '0.08em' }}>
                            ◈ Customer Profile
                        </span>
                    </div>
                    <div className="p-4" style={{ backgroundColor: '#ffffff' }}>

                        {/* Avatar + Name Row */}
                        <div className="d-flex align-items-center gap-3 mb-4">
                            <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                                 style={{
                                     width: 64, height: 64, fontSize: 22,
                                     background: 'linear-gradient(135deg, #0d2d5e, #1565c0)'
                                 }}>
                                {getInitials(fullName)}
                            </div>
                            <div>
                                <div className="fw-bold" style={{ fontSize: 20, color: '#0d2d5e' }}>
                                    {fullName}
                                </div>
                                <div className="mt-1" style={{ fontSize: 13, color: '#4a6fa5' }}>
                                    Customer ID: &nbsp;
                                    <span className="fw-bold px-2 py-1 rounded-2"
                                          style={{ backgroundColor: '#dbeafe', color: '#1d4ed8', fontSize: 13 }}>
                                        #{custId}
                                    </span>
                                    &nbsp;·&nbsp; {email}
                                </div>
                            </div>
                        </div>

                        {/* Info Grid — exact Customer.java fields */}
                        <div className="row g-2">
                            {[
                                { label: 'PAN Number',    value: pan },
                                { label: 'Aadhar Number', value: aadhar },
                                { label: 'Date of Birth', value: dob },
                                { label: 'Mobile Number', value: mobile },
                                { label: 'Address',       value: address, full: true },
                            ].map(item => (
                                <div key={item.label} className={item.full ? 'col-12' : 'col-md-3 col-6'}>
                                    <div className="rounded-3 p-2 h-100"
                                         style={{ backgroundColor: '#f0f6ff', border: '1px solid #bfdbfe' }}>
                                        <div style={{ fontSize: 10, color: '#6b7280',
                                                      textTransform: 'uppercase',
                                                      letterSpacing: '0.07em', marginBottom: 3 }}>
                                            {item.label}
                                        </div>
                                        <div style={{ fontSize: 14, fontWeight: 600, color: '#0d2d5e' }}>
                                            {item.value}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="row g-3 mb-3">
                    {[
                        { label: 'Total Accounts', value: report.accounts.length,
                          bg: '#0d2d5e', sub: '#93c5fd' },
                        { label: 'Active Loans',   value: report.loans.length,
                          bg: '#1d4ed8', sub: '#bfdbfe' },
                        { label: 'Total Balance',
                          value: `₹${totalBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
                          bg: '#065f46', sub: '#6ee7b7' },
                    ].map(s => (
                        <div key={s.label} className="col-4">
                            <div className="card border-0 shadow-sm rounded-4 text-center py-3"
                                 style={{ backgroundColor: s.bg }}>
                                <div style={{ color: s.sub, fontSize: 11, fontWeight: 600,
                                              textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                    {s.label}
                                </div>
                                <div className="fw-bold mt-1" style={{ fontSize: 24, color: '#ffffff' }}>
                                    {s.value}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── ACCOUNTS + LOANS ── */}
                <div className="row g-3 mb-3">

                    {/* ── ACCOUNTS — exact AccountDTO fields ── */}
                    <div className="col-md-6">
                        <div className="card border-0 shadow rounded-4 h-100 overflow-hidden">
                            <div className="py-2 px-4" style={{ backgroundColor: '#1d4ed8' }}>
                                <span className="fw-bold text-white text-uppercase"
                                      style={{ fontSize: 12, letterSpacing: '0.08em' }}>
                                    ◈ Linked Accounts
                                </span>
                            </div>
                            <div style={{ backgroundColor: '#ffffff' }}>
                                {report.accounts.length === 0 ? (
                                    <div className="text-center py-5"
                                         style={{ color: '#9ca3af', fontSize: 14 }}>
                                        No accounts linked to this customer.
                                    </div>
                                ) : report.accounts.map((acc, i) => {
                                    // ✅ 100% confirmed from AccountDTO.java
                                    const accNum    = acc.accountNumber;
                                    const accType   = acc.accountType   || 'Account';
                                    const accHolder = acc.accountHolderName;
                                    const balance   = Number(acc.balance || 0);
                                    const accEmail  = acc.email;
                                    const accMobile = acc.mobileNumber;
                                    const colors    = accTypeColor(accType);

                                    return (
                                        <div key={i}
                                             className={`px-3 py-3 ${i < report.accounts.length - 1 ? 'border-bottom' : ''}`}
                                             style={{ borderColor: '#e0ecff' }}>

                                            {/* Row 1: Type badge + Balance */}
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <span className="badge fw-semibold"
                                                      style={{
                                                          backgroundColor: colors.bg,
                                                          color: colors.color,
                                                          border: `1px solid ${colors.border}`,
                                                          fontSize: 12, padding: '5px 14px',
                                                          borderRadius: 20
                                                      }}>
                                                    {accType}
                                                </span>
                                                <div className="text-end">
                                                    <div style={{ fontSize: 10, color: '#9ca3af',
                                                                  textTransform: 'uppercase',
                                                                  letterSpacing: '0.05em' }}>
                                                        Balance
                                                    </div>
                                                    <div className="fw-bold"
                                                         style={{ fontSize: 18, color: '#065f46' }}>
                                                        ₹{balance.toLocaleString('en-IN',
                                                            { minimumFractionDigits: 2 })}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Row 2: Account Number */}
                                            <div className="fw-bold mb-1"
                                                 style={{ fontSize: 15, color: '#0d2d5e',
                                                          letterSpacing: '0.05em' }}>
                                                {accNum}
                                            </div>

                                            {/* Row 3: Holder name */}
                                            <div style={{ fontSize: 12, color: '#4a6fa5' }}>
                                                {accHolder}
                                            </div>

                                            {/* Row 4: Email + Mobile */}
                                            <div className="d-flex gap-3 mt-1 flex-wrap">
                                                {accEmail && (
                                                    <span style={{ fontSize: 11, color: '#9ca3af' }}>
                                                        ✉ {accEmail}
                                                    </span>
                                                )}
                                                {accMobile && (
                                                    <span style={{ fontSize: 11, color: '#9ca3af' }}>
                                                        📱 {accMobile}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* ── LOANS — exact Loan.java fields ── */}
                    <div className="col-md-6">
                        <div className="card border-0 shadow rounded-4 h-100 overflow-hidden">
                            <div className="py-2 px-4" style={{ backgroundColor: '#0d2d5e' }}>
                                <span className="fw-bold text-white text-uppercase"
                                      style={{ fontSize: 12, letterSpacing: '0.08em' }}>
                                    ◈ Loan Summary
                                </span>
                            </div>
                            <div className="p-3" style={{ backgroundColor: '#ffffff' }}>
                                {report.loans.length === 0 ? (
                                    <div className="text-center py-5"
                                         style={{ color: '#9ca3af', fontSize: 14 }}>
                                        No active loans for this customer.
                                    </div>
                                ) : report.loans.map((loan, idx) => {
                                    // ✅ 100% confirmed from Loan.java
                                    const loanAmt  = Number(loan.amount       || 0);
                                    const loanType = loan.loanType             || 'Loan';
                                    const tenure   = loan.tenure;
                                    const interest = loan.interestRate;
                                    const status   = loan.status               || 'PENDING';
                                    const loanId   = loan.loanId;
                                    const ltColors = loanTypeColor(loanType);
                                    const stColors = statusColor(status);

                                    return (
                                        <div key={idx} className="rounded-3 p-3 mb-2"
                                             style={{ backgroundColor: '#f0f6ff',
                                                      border: '1px solid #bfdbfe' }}>

                                            {/* Row 1: Loan Type + Status */}
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <span className="badge fw-semibold"
                                                      style={{
                                                          backgroundColor: ltColors.bg,
                                                          color: ltColors.color,
                                                          border: `1px solid ${ltColors.border}`,
                                                          fontSize: 12, padding: '5px 14px',
                                                          borderRadius: 20
                                                      }}>
                                                    {loanType}
                                                </span>
                                                <span className="badge fw-semibold"
                                                      style={{
                                                          backgroundColor: stColors.bg,
                                                          color: stColors.color,
                                                          border: `1px solid ${stColors.border}`,
                                                          fontSize: 11, padding: '4px 12px',
                                                          borderRadius: 20
                                                      }}>
                                                    {status}
                                                </span>
                                            </div>

                                            {/* Row 2: Amount */}
                                            <div className="fw-bold"
                                                 style={{ fontSize: 20, color: '#0d2d5e' }}>
                                                ₹{loanAmt.toLocaleString('en-IN')}
                                            </div>

                                            {/* Row 3: Tenure + Interest + Loan ID */}
                                            <div className="d-flex gap-3 mt-1 flex-wrap">
                                                <span style={{ fontSize: 12, color: '#4a6fa5' }}>
                                                    Tenure:&nbsp;
                                                    <strong>{tenure} months</strong>
                                                </span>
                                                <span style={{ fontSize: 12, color: '#4a6fa5' }}>
                                                    Interest:&nbsp;
                                                    <strong>{interest}%</strong>
                                                </span>
                                                <span style={{ fontSize: 12, color: '#9ca3af' }}>
                                                    ID: #{loanId}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── TRANSACTIONS ── */}
                <div className="card border-0 shadow rounded-4 overflow-hidden mb-4">
                    <div className="py-2 px-4" style={{ backgroundColor: '#0d2d5e' }}>
                        <span className="fw-bold text-white text-uppercase"
                              style={{ fontSize: 12, letterSpacing: '0.08em' }}>
                            ◈ Recent Transactions
                        </span>
                    </div>
                    <div style={{ backgroundColor: '#ffffff' }}>
                        {report.transactions.length === 0 ? (
                            <div className="text-center py-5"
                                 style={{ color: '#9ca3af', fontSize: 14 }}>
                                No transaction history found for this account.
                            </div>
                        ) : report.transactions.map((t, i) => {
                            const isDebit = ['WITHDRAW', 'TRANSFER',
                                             'withdraw', 'transfer'].includes(t.type);
                            const dateStr = t.transactionDate || t.transaction_date;
                            return (
                                <div key={i}
                                     className={`d-flex justify-content-between align-items-center px-4 py-3 ${i < report.transactions.length - 1 ? 'border-bottom' : ''}`}
                                     style={{ borderColor: '#e0ecff' }}>

                                    {/* Left: Icon + Type + Date */}
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                                             style={{
                                                 width: 40, height: 40, fontSize: 16,
                                                 backgroundColor: isDebit ? '#dc2626' : '#059669'
                                             }}>
                                            {isDebit ? '↑' : '↓'}
                                        </div>
                                        <div>
                                            <div className="fw-bold"
                                                 style={{ fontSize: 14, color: '#0d2d5e' }}>
                                                {t.type}
                                            </div>
                                            <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>
                                                {dateStr
                                                    ? new Date(dateStr).toLocaleDateString('en-IN', {
                                                        day: '2-digit', month: 'short', year: 'numeric'
                                                      })
                                                    : 'N/A'}
                                                {t.status && (
                                                    <span className="ms-2 badge"
                                                          style={{
                                                              backgroundColor: '#f0f6ff',
                                                              color: '#4a6fa5',
                                                              border: '1px solid #bfdbfe',
                                                              fontSize: 10
                                                          }}>
                                                        {t.status}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right: Amount */}
                                    <div className="fw-bold"
                                         style={{ fontSize: 16,
                                                  color: isDebit ? '#dc2626' : '#059669' }}>
                                        {isDebit ? '−' : '+'}&nbsp;
                                        ₹{Number(t.amount || 0).toLocaleString('en-IN')}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CustomerDetails;