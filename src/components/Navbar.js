import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const activeClass = (path) =>
    location.pathname === path ? "text-white fw-bold active" : "text-white-50";

  return (
    <nav 
      className="navbar navbar-expand-lg navbar-dark shadow-sm py-3" 
      style={{ backgroundColor: "#007bff" }} 
    >
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <span className="fs-3 me-2">🏦</span>
          <span className="fw-bold text-white fs-4">Gemini Bank</span>
        </Link>

        <button
          className="navbar-toggler border-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className={`nav-link px-3 ${activeClass("/")}`} to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link px-3 ${activeClass("/customers")}`} to="/customers">
                Customers
              </Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link px-3 ${activeClass("/accounts")}`} to="/accounts">
                Accounts
              </Link>
            </li>

            {/* NEW: Loan List Link */}
            <li className="nav-item">
              <Link className={`nav-link px-3 ${activeClass("/loans")}`} to="/loans">
                Loans
              </Link>
            </li>
            
            <li className="nav-item ms-lg-2">
              <Link
                className={`nav-link px-3 rounded-pill border border-white text-white me-2 ${
                    location.pathname === "/register" ? "bg-white text-primary" : ""
                }`}
                to="/register"
                style={{ fontSize: '0.9rem', fontWeight: '600' }}
              >
                + Register Customer
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link px-4 rounded-pill border border-white text-white ${
                    location.pathname === "/create" ? "bg-white text-primary" : ""
                }`}
                to="/create"
                style={{ fontSize: '0.9rem', fontWeight: '600' }}
              >
                + Open Account
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;