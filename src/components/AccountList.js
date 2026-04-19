import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import navigate
import { getAllAccounts, deleteAccount, updateAccount } from "../services/api";

function AccountList() {
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [editData, setEditData] = useState(null);
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getAllAccounts();
    setAccounts(data || []);
  };

  const handleDelete = async (accNo) => {
    if (!window.confirm("Are you sure you want to delete this account?")) return;
    await deleteAccount(accNo);
    loadData();
  };

  const handleEdit = (acc) => {
    setEditData(acc);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateAccount(editData.accountNumber, editData);
    alert("Account Updated Successfully");
    setEditData(null);
    loadData();
  };

  const getTypeBadge = (type) => {
    const upperType = type?.toUpperCase();
    switch (upperType) {
      case 'SAVING': return 'bg-success bg-opacity-10 text-success border border-success';
      case 'CURRENT': return 'bg-primary bg-opacity-10 text-primary border border-primary';
      case 'FIXED': return 'bg-info bg-opacity-10 text-info border border-info';
      case 'SALARY': return 'bg-dark bg-opacity-10 text-dark border border-dark';
      default: return 'bg-secondary text-white';
    }
  };

  const filteredAccounts = accounts.filter(acc =>
    acc?.accountHolderName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">
      {/* UPDATE FORM */}
      {editData && (
        <div className="card border-0 shadow-lg rounded-4 mb-5 overflow-hidden">
          <div className="card-header bg-primary text-white p-3">
            <h5 className="mb-0">Edit Account Details</h5>
          </div>
          <div className="card-body p-4">
            <form onSubmit={handleUpdate} className="row g-3">
              <div className="col-md-6">
                <div className="form-floating">
                  <input className="form-control rounded-3" id="name" placeholder="Name" value={editData.accountHolderName}
                    onChange={e => setEditData({ ...editData, accountHolderName: e.target.value })} />
                  <label htmlFor="name">Account Holder Name</label>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <select className="form-select rounded-3" id="type" value={editData.accountType}
                    onChange={e => setEditData({ ...editData, accountType: e.target.value })}>
                    <option value="SAVING">SAVING</option>
                    <option value="CURRENT">CURRENT</option>
                    <option value="FIXED">FIXED</option>
                    <option value="SALARY">SALARY</option>
                  </select>
                  <label htmlFor="type">Account Type</label>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input type="number" className="form-control rounded-3" id="bal" placeholder="Balance" value={editData.balance}
                    onChange={e => setEditData({ ...editData, balance: e.target.value })} />
                  <label htmlFor="bal">Balance (₹)</label>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input className="form-control rounded-3" id="email" placeholder="Email" value={editData.email}
                    onChange={e => setEditData({ ...editData, email: e.target.value })} />
                  <label htmlFor="email">Email Address</label>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input className="form-control rounded-3" id="mobile" placeholder="Mobile" value={editData.mobileNumber}
                    onChange={e => setEditData({ ...editData, mobileNumber: e.target.value })} />
                  <label htmlFor="mobile">Mobile Number</label>
                </div>
              </div>
              <div className="col-12 mt-4">
                <button className="btn btn-primary px-4 py-2 rounded-pill shadow-sm me-2">Save Changes</button>
                <button type="button" className="btn btn-light px-4 py-2 rounded-pill border" onClick={() => setEditData(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SEARCH + TABLE SECTION */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary">Account Management</h2>
        <div className="position-relative w-25">
          <input
            className="form-control rounded-pill ps-4 border-0 shadow-sm"
            style={{ backgroundColor: '#f8f9fa' }}
            placeholder="Search accounts..."
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive shadow-sm rounded-4">
        <table className="table table-hover align-middle mb-0 bg-white">
          <thead className="table-light">
            <tr>
              <th className="ps-4 py-3">Holder Name</th>
              <th className="py-3">Account No</th>
              <th className="py-3">Type</th>
              <th className="py-3">Balance</th>
              <th className="py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAccounts.map(acc => (
              <tr key={acc.accountNumber}>
                <td className="ps-4 fw-semibold text-dark">{acc.accountHolderName}</td>
                <td className="text-muted">{acc.accountNumber}</td>
                <td>
                  <span className={`badge rounded-pill px-3 py-2 ${getTypeBadge(acc.accountType)}`}>
                    {acc.accountType}
                  </span>
                </td>
                <td className="fw-bold text-dark">₹{Number(acc.balance).toLocaleString('en-IN')}</td>
                <td className="text-center">
                  {/* Transaction Buttons */}
                  <button
                    className="btn btn-success btn-sm rounded-pill px-3 me-2"
                    onClick={() => navigate(`/transact/${acc.accountNumber}`)}
                  >
                    💰 Transact
                  </button>
                  <button
                    className="btn btn-info btn-sm text-white rounded-pill px-3 me-2"
                    onClick={() => navigate(`/history/${acc.accountNumber}`)}
                  >
                    📜 History
                  </button>
                  {/* Crud Buttons */}
                  <button
                    className="btn btn-outline-primary btn-sm rounded-pill px-3 me-2"
                    onClick={() => handleEdit(acc)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm rounded-pill px-3"
                    onClick={() => handleDelete(acc.accountNumber)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AccountList;