"use client";
import React from "react";
import { Container, Row, Col } from "reactstrap";

// Importing images
import service1 from "@/images/quality.png";
import service2 from "@/images/web.png";
import service3 from "@/images/about1.jpg";
import service4 from "@/images/custom.jpg";
import service5 from "@/images/price.jpg";
import service6 from "@/images/repair.jpg";

const services = [
  {
    id: 1,
    title: "Maintenance Contract",
    details: [
      "Annual Maintenance Contract (AMC)",
      "Facility Management Services (FMS)",
      "Annual Service Contract (ASC)",
      "On Call Services (OCS)",
    ],
    img: service1,
  },
  {
    id: 2,
    title: "Web Development",
    details: [
      "Website Design",
      "Content Management",
      "E-commerce Development",
      "Web Applications",
    ],
    img: service2,
  },
  {
    id: 3,
    title: "App Development",
    details: [
      "Android & iOS Apps",
      "Flutter & React Native",
      "Custom Business Apps",
    ],
    img: service3,
  },
  {
    id: 4,
    title: "Industrial Automation",
    details: ["SCADA Development", "Electrical Furnace Automation"],
    img: service4,
  },
  {
    id: 5,
    title: "Server Administration",
    details: ["Server Budgeting", "Infrastructure Planning"],
    img: service5,
  },
  {
    id: 6,
    title: "Surveillance Maintenance",
    details: ["IP Camera Installation", "Remote Surveillance Setup"],
    img: service6,
  },
];

const Services = () => {
  return (
    <section className="py-4" style={{ backgroundColor: "#ffffff" }}>
      <Container>
        {/* Minimal Header - Takes less vertical space */}
        <Row className="mb-4 text-center">
          <Col>
            <h3 
              className="fw-semibold mb-1" 
              style={{ 
                fontSize: "1.75rem", 
                color: "#1e293b"
              }}
            >
              Our Services
            </h3>
            <p 
              className="text-secondary small" 
              style={{ maxWidth: "500px", margin: "0 auto" }}
            >
              IT solutions for your business
            </p>
          </Col>
        </Row>

        {/* Compact Grid - Enhanced with depth */}
        <Row className="g-3">
          {services.map((service) => (
            <Col lg={4} md={6} key={service.id}>
              <div
                className="p-3 rounded-3 h-100"
                style={{
                  background: "#f2f2f2",
                  border: "1px solid rgba(0,0,0,0.05)",
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "rgba(61, 139, 255, 0.3)";
                  e.currentTarget.style.boxShadow = "0 20px 35px -8px rgba(61, 139, 255, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.05)";
                  e.currentTarget.style.boxShadow = "0 10px 30px -10px rgba(0,0,0,0.1)";
                }}
              >
                {/* Compact Header - Smaller icon and title */}
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: "46px",
                      height: "46px",
                      background: "#f8fafd",
                      borderRadius: "10px",
                    }}
                  >
                    <img
                      src={service.img.src}
                      alt={service.title}
                      style={{
                        width: "36px",
                        height: "36px",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                  <h4 className="h6 fw-semibold mb-0" style={{ color: "#1e293b" }}>
                    {service.title}
                  </h4>
                </div>

                {/* Tight Bulletin List - Numbered 1,2,3 with reduced gap */}
                <div className="d-flex flex-column" style={{ gap: "0.5rem" }}>
                  {service.details.map((item, i) => (
                    <div
                      key={i}
                      className="d-flex align-items-start gap-2"
                      style={{ fontSize: "0.85rem" }}
                    >
                      <span 
                        className="d-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-medium"
                        style={{
                          width: "18px",
                          height: "18px",
                          fontSize: "0.7rem",
                          marginTop: "2px",
                          flexShrink: 0,
                          background: "#3d8bff"
                        }}
                      >
                        {i + 1}
                      </span>
                      <span style={{ color: "#475569", lineHeight: "1.4" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Minimal CTA - Just a simple button */}
        <Row className="mt-4 pt-2">
          <Col className="text-center">
            <button
              className="btn btn-primary px-4 py-2 rounded-pill"
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                boxShadow: "0 8px 16px -6px rgba(61, 139, 255, 0.4)"
              }}
            >
              Contact Us
            </button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Services;