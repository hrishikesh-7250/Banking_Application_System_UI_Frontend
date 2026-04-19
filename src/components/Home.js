import React from 'react';

const Home = () => {
  // Enhanced style for fit-cover images within sections
  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "1rem",
    display: "block",
    transition: "transform 0.4s ease-in-out"
  };

  // 🌌 Main container style with fixed full-page background
  const mainPageStyle = {
    backgroundImage: "url('/images/background.jpg')", //
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed", // Keeps background stationary while scrolling
    minHeight: "100vh",
    overflowX: "hidden"
  };

  return (
    <div className="container-fluid p-0" style={mainPageStyle}>
      {/* Semi-transparent overlay to ensure text readability against the background */}
      <div style={{ backgroundColor: "rgba(237, 247, 243, 0.85)", minHeight: "100vh" }}>
        
        {/* ==========================
            🔥 HERO SECTION (Pure Gemini Image Cover)
        ========================== */}
        <div 
          className="position-relative w-100" 
          style={{ 
            backgroundImage: "url('/images/GeminiBank.png')", //
            backgroundSize: "cover", 
            backgroundPosition: "center",
            height: "85vh", 
            borderRadius: "0 0 50px 50px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}
        >
          <div 
            className="position-absolute top-0 start-0 w-100 h-100" 
            style={{ 
              background: "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.4))", 
              borderRadius: "0 0 50px 50px" 
            }}
          ></div>
        </div>

        {/* ==========================
            ⭐ INTERACTIVE SERVICES (Full Width Spacing)
        ========================== */}
        <div className="w-100 px-3" style={{ marginTop: "-50px" }}>
          <div className="row g-3 justify-content-center m-0">
            {[
              { title: "ATM Services", text: "Locate 10,000+ ATMs", icon: "🏧" },
              { title: "Cash Deposit", text: "Instant credit", icon: "💰" },
              { title: "Secure Vault", text: "Safety for assets", icon: "🔒" },
              { title: "Online Transfer", text: "Zero-fee", icon: "⚡" }
            ].map((item, index) => (
              <div className="col-6 col-md-3" key={index}>
                <div className="card h-100 border-0 shadow-sm rounded-4 text-center p-4 border-top border-primary border-4">
                  <div className="display-5 mb-2">{item.icon}</div>
                  <h5 className="fw-bold mb-1 text-dark">{item.title}</h5>
                  <p className="small text-muted mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==========================
            📸 VISUAL INFORMATION SECTION (Full Width Layout)
        ========================== */}
        <div className="w-100 py-5 px-0 mt-4 overflow-hidden">
          
          {/* SECTION 1: ATM */}
          <div className="row align-items-center mb-5 g-0 m-0">
            <div className="col-md-6 p-4 p-md-5 text-center">
              <img 
                src="/images/ATM.jpg" //
                alt="ATM Service" 
                className="img-fluid shadow-lg rounded-4" 
                style={{ maxHeight: "450px", width: "100%", ...imageStyle }}
              />
            </div>
            <div className="col-md-6 p-4 p-md-5">
              <h2 className="display-5 fw-bold text-primary mb-3">Smart ATM Network</h2>
              <p className="text-secondary lead fs-4">Our next-generation ATMs don't just dispense cash. You can deposit checks, pay bills, and update your KYC information instantly.</p>
              <div className="row mt-4 fw-bold text-dark fs-5">
                <div className="col-6 mb-2">✅ Contactless</div>
                <div className="col-6 mb-2">✅ Biometric</div>
                <div className="col-6 mb-2">✅ Multi-Currency</div>
                <div className="col-6 mb-2">✅ 24/7 Access</div>
              </div>
            </div>
          </div>

          {/* SECTION 2: CASH MANAGEMENT */}
          <div className="row align-items-center flex-row-reverse mb-5 g-0 m-0">
            <div className="col-md-6 p-4 p-md-5 text-center">
              <img 
                src="/images/moeny.jpg" //
                alt="Cash Management" 
                className="img-fluid shadow-lg rounded-4" 
                style={{ maxHeight: "450px", width: "100%", ...imageStyle }}
              />
            </div>
            <div className="col-md-6 p-4 p-md-5 text-md-end">
              <h2 className="display-5 fw-bold text-success mb-3">Cash Management</h2>
              <p className="text-secondary lead fs-4">Handling large volumes of cash for your business? Our "Doorstep Banking" features ensure your money is safe and working for you immediately.</p>
              <div className="bg-white p-4 rounded-4 shadow-sm border-end border-success border-5 mt-3 d-inline-block text-start">
                <p className="mb-0 fw-bold text-dark italic fs-5">"Insured cash-in-transit tracked in real-time."</p>
              </div>
            </div>
          </div>

          {/* SECTION 3: CARDS */}
          <div className="row align-items-center g-0 m-0 pb-5">
            <div className="col-md-6 p-4 p-md-5 text-center">
              <img 
                src="/images/card.jpg" //
                alt="Bank Cards" 
                className="img-fluid shadow-lg rounded-4" 
                style={{ maxHeight: "450px", width: "100%", ...imageStyle }}
              />
            </div>
            <div className="col-md-6 p-4 p-md-5">
              <h2 className="display-5 fw-bold text-dark mb-3">Platinum Credit Cards</h2>
              <p className="text-secondary lead fs-4">Elevate your lifestyle with global lounge access, 5% cashback, and zero annual fees for the first year.</p>
              <button className="btn btn-dark btn-lg rounded-pill px-5 mt-3 shadow py-3">Apply for Card</button>
            </div>
          </div>
        </div>

        {/* ==========================
            📊 LIVE STATISTICS (Dark Full Width)
        ========================== */}
        <div className="bg-dark text-white py-5 px-0">
          <div className="row text-center m-0">
            <div className="col-md-4 mb-3">
              <h1 className="fw-bold text-primary display-3">2M+</h1>
              <p className="text-muted small text-uppercase fw-bold tracking-widest">Active Users</p>
            </div>
            <div className="col-md-4 mb-3">
              <h1 className="fw-bold text-primary display-3">₹500Cr+</h1>
              <p className="text-muted small text-uppercase fw-bold tracking-widest">Daily Transactions</p>
            </div>
            <div className="col-md-4 mb-3">
              <h1 className="fw-bold text-primary display-3">99.9%</h1>
              <p className="text-muted small text-uppercase fw-bold tracking-widest">Server Uptime</p>
            </div>
          </div>
        </div>

        {/* ==========================
            FOOTER STICKER
        ========================== */}
        <div className="w-100 text-center py-5">
          <div className="badge rounded-pill bg-warning text-dark px-5 py-3 shadow-sm fs-5">
            ⚠️ Secure Banking Tip: Never share your OTP or Password with anyone!
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;