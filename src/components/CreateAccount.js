import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createAccount } from "../services/api";

function CreateAccount() {
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerId: "",
    accountHolderName: "",
    accountType: "SAVINGS",
    balance: "",
    email: "",
    mobileNumber: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // ✅ Auto-fill state from the registration flow
    if (location.state && location.state.customerId) {
      console.log("Data received from Registration:", location.state);
      setForm((prevForm) => ({
        ...prevForm,
        customerId: location.state.customerId,
        accountHolderName: location.state.fullName || "",
        email: location.state.email || "",
        mobileNumber: location.state.mobileNumber || ""
      }));
    } else {
      setErrors({ api: "⚠️ Please register a customer first before opening an account." });
      const timer = setTimeout(() => navigate("/"), 2000);
      return () => clearTimeout(timer);
    }
  }, [location.state, navigate]);

  const validate = () => {
    let err = {};
    if (!form.customerId) err.customerId = "Customer ID is missing.";
    if (!form.balance || Number(form.balance) < 1000) {
      err.balance = "Min deposit ₹1000 required to open account";
    }
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    const err = validate();
    
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    setLoading(true);
    try {
      /** * ✅ CRITICAL FIX: 
       * Your Java AccountDTO uses @NotBlank and @Pattern for holder name, 
       * email, and mobile. We must include them in the payload.
       */
      const payload = {
        customerId: Number(form.customerId),
        accountHolderName: form.accountHolderName,
        accountType: form.accountType,
        balance: Number(form.balance),
        email: form.email,
        mobileNumber: form.mobileNumber
      };

      console.log("Sending Payload to Port 8080:", payload);
      
      const result = await createAccount(payload);
      console.log("Success Response:", result);
      
      setSuccess(`✅ ${form.accountType} Account Activated Successfully!`);
      setTimeout(() => navigate("/accounts"), 3000);

    } catch (error) {
      console.error("Detailed Error:", error);
      
      if (!error.response) {
        setErrors({ api: "❌ Connection Refused: Is Account Service (8080) running?" });
      } else {
        // Handle specific Spring Boot Validation errors if available
        const serverMsg = error.response.data?.message || "Internal Server Error";
        setErrors({ api: `❌ Failed: ${serverMsg}` });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4 mb-5" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          
          {success && (
            <div className="alert alert-success border-0 shadow-sm small py-3 text-center fw-bold animate__animated animate__fadeInUp">
              {success} <br/> <span className="small fw-normal">Redirecting to account list...</span>
            </div>
          )}
          
          {errors.api && (
            <div className="alert alert-danger border-0 shadow-sm small py-2 text-center fw-bold">
              {errors.api}
            </div>
          )}

          <div className="card border-0 shadow-lg p-3 rounded-4 bg-white overflow-hidden position-relative">
            <div className="position-absolute top-0 start-0 w-100 bg-primary" style={{height: '5px'}}></div>
            
            <div className="card-body">
              <div className="mb-4">
                <h4 className="card-title mb-1 fw-bold text-dark">Open New Account</h4>
                <p className="small text-muted">Confirm details for <strong>{form.accountHolderName}</strong></p>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-secondary">Customer ID</label>
                    <input type="text" className="form-control form-control-sm border-0 bg-light fw-bold" value={form.customerId} readOnly />
                  </div>

                  <div className="col-md-8">
                    <label className="form-label small fw-bold text-secondary">A/C Holder Name</label>
                    <input type="text" className="form-control form-control-sm border-0 bg-light text-muted" value={form.accountHolderName} readOnly />
                  </div>

                  <div className="col-12">
                    <div className="p-2 bg-light rounded-3 d-flex justify-content-between">
                        <span className="small text-muted">{form.email}</span>
                        <span className="small text-muted fw-bold">{form.mobileNumber}</span>
                    </div>
                  </div>

                  <hr className="my-3 opacity-25" />

                  <div className="col-md-12">
                    <label className="form-label small fw-bold text-primary">Select Account Type</label>
                    <select
                      className="form-select form-select-sm border-0 bg-light fw-bold shadow-none"
                      value={form.accountType}
                      onChange={(e) => setForm({ ...form, accountType: e.target.value })}
                    >
                      <option value="SAVINGS">SAVINGS ACCOUNT</option>
                      <option value="CURRENT">CURRENT ACCOUNT</option>
                      <option value="FIXED">FIXED DEPOSIT</option>
                      <option value="SALARY">SALARY ACCOUNT</option>
                    </select>
                  </div>

                  <div className="col-md-12">
                    <label className="form-label small fw-bold text-primary">Initial Deposit (₹)</label>
                    <div className="input-group input-group-sm">
                        <span className="input-group-text border-0 bg-light">₹</span>
                        <input
                            type="number"
                            className={`form-control form-control-sm shadow-none border-0 bg-light ${errors.balance ? 'is-invalid' : ''}`}
                            placeholder="Min ₹1000"
                            value={form.balance}
                            onChange={(e) => setForm({ ...form, balance: e.target.value })}
                            required
                        />
                    </div>
                    {errors.balance && <div className="text-danger small mt-1 fw-bold" style={{fontSize: '11px'}}>{errors.balance}</div>}
                  </div>
                </div>

                <div className="mt-4">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-sm w-100 py-2 rounded-3 fw-bold shadow-sm"
                    disabled={loading || !!success}
                  >
                    {loading ? "PROCESSING..." : "ACTIVATE BANK ACCOUNT"}
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          <div className="text-center mt-4">
             <button className="btn btn-link text-decoration-none text-muted small" onClick={() => navigate(-1)}>
                ← Go back to edit details
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;