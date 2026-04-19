import React from 'react';

const Footer = () => {
  return (
    // ↕️ HEIGHT REDUCED HERE: Changed pt-5 to pt-4 and removed large top border radius
    <footer className="text-white pt-4 pb-2" style={{ backgroundColor: "#002147", borderRadius: "20px 20px 0 0" }}>
      <div className="container py-2"> {/* ↕️ HEIGHT REDUCED HERE: Changed py-4 to py-2 */}
        <div className="row g-3"> {/* ↕️ HEIGHT REDUCED HERE: Changed g-4 to g-3 for tighter spacing */}
          
          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold mb-2 text-info"> {/* ↕️ HEIGHT REDUCED HERE: Changed mb-3 to mb-2 */}
              <span className="me-2">🏛️</span>Gemini Bank
            </h4>
            <p className="opacity-75 pe-lg-5 small">
              Secure digital banking experience with world-class security.
            </p>
            <div className="d-flex gap-2 mt-2"> {/* ↕️ HEIGHT REDUCED HERE: mt-4 to mt-2, gap-3 to gap-2 */}
              {['F', 'T', 'I', 'L'].map((icon) => (
                <a key={icon} href={`#`} className="text-white text-decoration-none bg-white bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "32px", height: "32px", transition: "0.3s" }}>
                   <small className="fw-bold">{icon}</small>
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-2">Services</h6> {/* ↕️ HEIGHT REDUCED HERE: h5 to h6, mb-4 to mb-2 */}
            <ul className="list-unstyled opacity-75 small mb-0">
              <li className="mb-1"><a href="#p" className="text-white text-decoration-none hover-link">Personal</a></li>
              <li className="mb-1"><a href="#b" className="text-white text-decoration-none hover-link">Business</a></li>
              <li className="mb-1"><a href="#i" className="text-white text-decoration-none hover-link">Invest</a></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-12 ms-auto">
            {/* ↕️ HEIGHT REDUCED HERE: p-4 to p-3 */}
            <div className="bg-white bg-opacity-10 p-3 rounded-4 shadow-sm border border-white border-opacity-10">
              <h6 className="fw-bold mb-2">Stay Updated</h6> {/* ↕️ HEIGHT REDUCED HERE: mb-3 to mb-2 */}
              <div className="input-group input-group-sm"> {/* ↕️ HEIGHT REDUCED HERE: added input-group-sm */}
                <input 
                  type="email" 
                  className="form-control bg-light border-0 rounded-start-pill ps-3" 
                  placeholder="Email" 
                />
                <button className="btn btn-info px-3 rounded-end-pill fw-bold">
                  Join
                </button>
              </div>
            </div>
          </div>

        </div>

        <hr className="my-3 border-white opacity-25" /> {/* ↕️ HEIGHT REDUCED HERE: my-5 to my-3 */}

        <div className="row align-items-center pb-2"> {/* ↕️ HEIGHT REDUCED HERE: Added pb-2 */}
          <div className="col-md-6 text-center text-md-start">
            <p className="x-small mb-0 opacity-50" style={{ fontSize: '12px' }}>
              © 2026 Gemini Bank Ltd. ISO 27001 Certified.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            <div className="d-inline-flex gap-2 align-items-center opacity-75">
              <span className="badge bg-light text-dark p-1 px-2 rounded-2" style={{ fontSize: '10px' }}>PCI DSS</span>
              <span className="badge bg-light text-dark p-1 px-2 rounded-2" style={{ fontSize: '10px' }}>Secure SSL</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-link:hover {
          color: #0dcaf0 !important;
          padding-left: 4px;
          transition: all 0.2s ease;
        }
      `}</style>
    </footer>
  );
};

export default Footer;