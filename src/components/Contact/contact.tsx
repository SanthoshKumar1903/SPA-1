import React from "react";

const Contact = () => {
    return (
        <section className="py-5 bg-white">
            <div className="container">
                {/* Header - matching other components */}
                <div className="text-center mb-5">
                    <h2 className="fw-semibold" style={{ fontSize: "1.75rem", color: "#1e293b" }}>
                        Contact <span style={{ color: "#3d8bff" }}>Us</span>
                    </h2>
                    <p className="text-secondary small" style={{ maxWidth: "500px", margin: "0 auto" }}>
                        Get in touch with our team
                    </p>
                    <div style={{ width: "60px", height: "3px", background: "#3d8bff", margin: "12px auto 0" }} />
                </div>

                <div className="row g-4">
                    {/* Left Column - Contact Info */}
                    <div className="col-lg-5">
                        <div className="bg-white p-4 rounded-4 h-100" style={{ 
                            border: "1px solid #f1f4f9",
                            boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
                        }}>
                            <h3 className="h5 fw-semibold mb-4 pb-2 border-bottom" style={{ color: "#1e293b" }}>
                                <i className="bi bi-chat-dots me-2" style={{ color: "#3d8bff" }}></i>
                                Get in Touch
                            </h3>
                            
                            <div className="d-flex flex-column gap-4">
                                {/* Address Cards - More prominent */}
                                <div className="p-3 rounded-3" style={{ background: "#f8fafc" }}>
                                    <h4 className="small fw-semibold text-uppercase mb-3" style={{ color: "#3d8bff", fontSize: "0.7rem", letterSpacing: "0.5px" }}>
                                        <i className="bi bi-building me-1"></i> Business Address
                                    </h4>
                                    <div className="d-flex gap-3">
                                        <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: "40px", height: "40px", background: "#e6f0ff", color: "#3d8bff", flexShrink: 0 }}>
                                            <i className="bi bi-shop" style={{ fontSize: "1.1rem" }}></i>
                                        </div>
                                        <div>
                                            <p className="mb-1 fw-medium" style={{ fontSize: "0.9rem", color: "#1e293b" }}>Main Office</p>
                                            <p className="mb-0" style={{ fontSize: "0.85rem", color: "#475569", lineHeight: "1.5" }}>
                                                203, Theni Rd, Chavadi, Kalavasal,<br />Madurai, Tamil Nadu 625016
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 rounded-3" style={{ background: "#f8fafc" }}>
                                    <h4 className="small fw-semibold text-uppercase mb-3" style={{ color: "#3d8bff", fontSize: "0.7rem", letterSpacing: "0.5px" }}>
                                        <i className="bi bi-envelope me-1"></i> Registered Address
                                    </h4>
                                    <div className="d-flex gap-3">
                                        <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: "40px", height: "40px", background: "#e6f0ff", color: "#3d8bff", flexShrink: 0 }}>
                                            <i className="bi bi-house-door" style={{ fontSize: "1.1rem" }}></i>
                                        </div>
                                        <div>
                                            <p className="mb-1 fw-medium" style={{ fontSize: "0.9rem", color: "#1e293b" }}>Corporate Office</p>
                                            <p className="mb-0" style={{ fontSize: "0.85rem", color: "#475569", lineHeight: "1.5" }}>
                                                NO.39, Ram nagar 3rd street,<br />S.S colony Madurai-625009
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Methods - Compact */}
                                <div className="row g-2 mt-2">
                                    <div className="col-6">
                                        <div className="p-2 rounded-3 text-center" style={{ background: "#f8fafc" }}>
                                            <div className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-2" style={{ width: "32px", height: "32px", background: "#e6f0ff", color: "#3d8bff" }}>
                                                <i className="bi bi-telephone" style={{ fontSize: "0.9rem" }}></i>
                                            </div>
                                            <p className="small fw-medium mb-0" style={{ fontSize: "0.7rem", color: "#1e293b" }}>Call Us</p>
                                            <p className="small mb-0" style={{ fontSize: "0.7rem", color: "#475569" }}>+91 8015698037</p>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="p-2 rounded-3 text-center" style={{ background: "#f8fafc" }}>
                                            <div className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-2" style={{ width: "32px", height: "32px", background: "#e6f0ff", color: "#3d8bff" }}>
                                                <i className="bi bi-envelope" style={{ fontSize: "0.9rem" }}></i>
                                            </div>
                                            <p className="small fw-medium mb-0" style={{ fontSize: "0.7rem", color: "#1e293b" }}>Email</p>
                                            <p className="small mb-0" style={{ fontSize: "0.7rem", color: "#475569" }}>intelixent@gmail.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div className="col-lg-7">
                        <div className="bg-white p-4 rounded-4" style={{ 
                            border: "1px solid #f1f4f9",
                            boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
                        }}>
                            <h3 className="h5 fw-semibold mb-4 pb-2 border-bottom" style={{ color: "#1e293b" }}>
                                <i className="bi bi-pencil-square me-2" style={{ color: "#3d8bff" }}></i>
                                Send Message
                            </h3>
                            
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="small fw-medium mb-1" style={{ fontSize: "0.8rem", color: "#475569" }}>
                                        <i className="bi bi-person me-1" style={{ fontSize: "0.7rem" }}></i> Full Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm border-0 rounded-3"
                                        style={{ background: "#f8fafc", fontSize: "0.9rem", padding: "0.6rem 1rem" }}
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="small fw-medium mb-1" style={{ fontSize: "0.8rem", color: "#475569" }}>
                                        <i className="bi bi-envelope me-1" style={{ fontSize: "0.7rem" }}></i> Email Address
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control form-control-sm border-0 rounded-3"
                                        style={{ background: "#f8fafc", fontSize: "0.9rem", padding: "0.6rem 1rem" }}
                                        placeholder="Your Mail"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="small fw-medium mb-1" style={{ fontSize: "0.8rem", color: "#475569" }}>
                                        <i className="bi bi-tag me-1" style={{ fontSize: "0.7rem" }}></i> Subject
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm border-0 rounded-3"
                                        style={{ background: "#f8fafc", fontSize: "0.9rem", padding: "0.6rem 1rem" }}
                                        placeholder="Inquiry about products"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="small fw-medium mb-1" style={{ fontSize: "0.8rem", color: "#475569" }}>
                                        <i className="bi bi-telephone me-1" style={{ fontSize: "0.7rem" }}></i> Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm border-0 rounded-3"
                                        style={{ background: "#f8fafc", fontSize: "0.9rem", padding: "0.6rem 1rem" }}
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                                <div className="col-12">
                                    <label className="small fw-medium mb-1" style={{ fontSize: "0.8rem", color: "#475569" }}>
                                        <i className="bi bi-chat me-1" style={{ fontSize: "0.7rem" }}></i> Message
                                    </label>
                                    <textarea
                                        className="form-control border-0 rounded-3"
                                        style={{ background: "#f8fafc", fontSize: "0.9rem", padding: "0.6rem 1rem", minHeight: "120px" }}
                                        placeholder="Tell us about your requirements..."
                                    ></textarea>
                                </div>
                                <div className="col-12">
                                    <div className="d-flex gap-2 mt-2">
                                        <button className="btn border-0 rounded-pill px-4 py-2" style={{ background: "#3d8bff", color: "white", fontSize: "0.9rem" }}>
                                            <i className="bi bi-send me-2" style={{ fontSize: "0.8rem" }}></i>
                                            Send Message
                                        </button>
                                        <button className="btn rounded-pill px-4 py-2" style={{ background: "#f1f4f9", color: "#475569", fontSize: "0.9rem", border: "1px solid #e9ecef" }}>
                                            <i className="bi bi-arrow-counterclockwise me-2" style={{ fontSize: "0.8rem" }}></i>
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div className="mt-5">
                    <div className="rounded-4 overflow-hidden" style={{ 
                        border: "1px solid #f1f4f9",
                        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
                    }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d205.00808898754624!2d78.09291906754808!3d9.932736632635146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00cf6a182f9223%3A0x5029c6e26451a05!2s204G%2C%20Theni%20Main%20Rd%2C%20Chavadi%2C%20Sammatipuram%2C%20Madurai%2C%20Tamil%20Nadu%20625016!5e1!3m2!1sen!2sin!4v1741171232684!5m2!1sen!2sin"
                            width="100%"
                            height="280"
                            loading="lazy"
                            style={{ border: 0, display: "block" }}
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;