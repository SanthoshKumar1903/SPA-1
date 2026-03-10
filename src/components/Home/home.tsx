"use client";
import { useState, useEffect } from 'react';
import styles from './home.module.css';
import { Button, Col, Container, Row } from "reactstrap";
import heroimg from '@/images/repair.jpg'
import heroimg2 from '@/images/service2.png'

const slides = [
  {
    id: 1,
    title: "Technology For Tomorrow",
    description: "Premium computer hardware, industrial RO water systems, and enterprise-grade security cameras. Backed by expert support and years of industry experience.",
    btn1: "Explore Products",
    btn1Link: "#products",
    btn2: "Contact Us",
    btn2Link: "#contact",
    image: heroimg.src,
    alt: "repair man"
  },
  {
    id: 2,
    title: "Expert Solutions & Support",
    description: "Professional repair services, custom PC builds, and 24/7 technical support for all your electronics needs.",
    btn1: "Book Service",
    btn1Link: "#services",
    btn2: "Learn More",
    btn2Link: "#about",
    image: heroimg2.src,
    alt: "repair services"
  }
];

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToIndex = (index: any) => {
    setActiveIndex(index);
  };

  return (
    <section id="home" className={styles.heroWrapper}>
      <Container className="h-100">
        <Row className="align-items-center" style={{ minHeight: 'calc(100vh - 100px)' }}>
          {/* Left content */}
          <Col lg="6" className="mb-4 mb-lg-0">
            <h1 className="fw-semibold mb-3" style={{ fontSize: "2.5rem", color: "#1e293b" }}>
              {slides[activeIndex].title}
            </h1>
            <p className="mb-3" style={{ fontSize: "1.1rem", maxWidth: "90%" }}>
              {slides[activeIndex].description}
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Button 
                color="dark" 
                href={slides[activeIndex].btn1Link}
                style={{ padding: "10px 24px", fontSize: "0.95rem" }}
              >
                {slides[activeIndex].btn1}
              </Button>
              <Button 
                outline 
                color="light" 
                href={slides[activeIndex].btn2Link}
                style={{ padding: "10px 24px", fontSize: "0.95rem" }}
              >
                {slides[activeIndex].btn2}
              </Button>
            </div>
          </Col>
          
          {/* Right content */}
          <Col lg="6" className="text-center">
            <img 
              src={slides[activeIndex].image} 
              alt={slides[activeIndex].alt}
              className="img-fluid rounded-3 shadow"
              style={{ 
                maxWidth: '90%', 
                height: 'auto',
                maxHeight: '500px',
                objectFit: 'contain'
              }}
            />
          </Col>
        </Row>

      </Container>
    </section>
  );
}