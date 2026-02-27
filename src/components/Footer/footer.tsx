const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: "#ffffff",
      borderTop: "1px solid #f1f4f9",
      padding: "1.5rem 0"
    }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <span style={{ 
              color: "#1e293b", 
              fontSize: "0.9rem",
              fontWeight: "500"
            }}>
              Intelixent IT Solutions
            </span>
            <span style={{ 
              color: "#cbd5e1", 
              margin: "0 0.75rem",
              fontSize: "0.9rem"
            }}>
              |
            </span>
            <span style={{ 
              color: "#64748b", 
              fontSize: "0.85rem"
            }}>
              © {new Date().getFullYear()} All rights reserved
            </span>
          </div>
          
          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            <span style={{ 
              color: "#64748b", 
              fontSize: "0.85rem",
              marginRight: "1.5rem"
            }}>
              Privacy Policy
            </span>
            <span style={{ 
              color: "#64748b", 
              fontSize: "0.85rem",
              marginRight: "1.5rem"
            }}>
              Terms of Use
            </span>
            <span style={{ 
              color: "#64748b", 
              fontSize: "0.85rem"
            }}>
              Contact
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer