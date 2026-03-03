"use client";
import React from "react";
import { Container, Row, Col } from "reactstrap";
import about1 from "@/images/about1.jpg";
import quality from "@/images/quality.png";
import custom from "@/images/custom.jpg";
import price from "@/images/price.jpg";
import repair from "@/images/repair.jpg";
import styles from "./about.module.css";

const About = () => {
  return (
    <section id="about" className={styles.aboutWrapper}>
      {/* SVG Background */}
      <div className={styles.aboutWave}></div>

      <Container className="position-relative z-2 py-4">
        {/* Section Title - Reduced size */}
        <Row>
          <Col className="text-center mb-5">
            <h2
              className="fw-semibold mb-1"
              style={{ fontSize: "1.75rem", color: "#1e293b" }}
            >
              About <span style={{ color: "#3d8bff" }}>Us</span>
            </h2>
          </Col>
        </Row>

        {/* Intro Section - Reduced size */}
        <Row className="align-items-center g-4 mb-4">
          <Col lg={6}>
            <h3 className="fw-semibold mb-3" style={{ fontSize: "1.5rem" }}>
              Welcome to AR It Solutions
            </h3>
            <p className="mb-3" style={{ fontSize: "1rem" }}>
              Your trusted partner for{" "}
              <strong>
                computer parts, electronics, and expert repair services
              </strong>
              . We provide high-quality products and reliable solutions for
              individuals and businesses.
            </p>
          </Col>
          <Col lg={6} className="text-center">
            <img
              src={about1.src}
              alt="About AR It Solutions"
              className="img-fluid rounded-3 shadow"
              style={{ maxWidth: "100%", height: "100%" }}
            />
          </Col>
        </Row>

        {/* What We Offer - Reduced card sizes */}
        <Row className="g-3 mb-4">
          <Col xs={12} className="text-center mb-3">
            <h4 className="fw-semibold" style={{ fontSize: "1.25rem" }}>
              What We Offer
            </h4>
          </Col>

          {[
            {
              title: "Quality Products",
              img: quality,
              description: "Premium components from trusted brands",
            },
            {
              title: "Expert Repairs",
              img: repair,
              description: "Certified technicians for all devices",
            },
            {
              title: "Custom Builds",
              img: custom,
              description: "Tailored PCs for your specific needs",
            },
            {
              title: "Affordable Pricing",
              img: price,
              description: "Best value for your investment",
            },
          ].map((item, index) => (
            <Col md={6} lg={3} key={index}>
              <div
                className=" p-3 rounded-3 shadow-sm h-100 text-center"
                style={{ backgroundColor: "#f3f3f3" }}
              >
                <div
                  className="mb-3 p-2 d-inline-block rounded-circle"
                  style={{ backgroundColor: "#f0f7ff" }}
                >
                  <img
                    src={item.img.src}
                    alt={item.title}
                    className="img-fluid"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <h5
                  className="fw-semibold mb-2"
                  style={{ color: "#3d8bff", fontSize: "1rem" }}
                >
                  {item.title}
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>
                  {item.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default About;
