const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: "#ffffff",
      borderTop: "2px solid #016DB6",
      padding: "2rem 0",
      marginTop: "2rem"
    }}>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <span style={{ 
              color: "#016DB6", 
              fontSize: "1.1rem",
              fontWeight: "600",
              letterSpacing: "0.5px"
            }}>
              AR It Solutions
            </span>
            <span style={{ 
              color: "#cbd5e1", 
              margin: "0 1rem",
              fontSize: "1rem"
            }}>
              |
            </span>
            <span style={{ 
              color: "#64748b", 
              fontSize: "0.9rem"
            }}>
              © {new Date().getFullYear()} All rights reserved
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer