"use client";
import styles from './home.module.css';
import { Button, Col, Container, Row } from "reactstrap";
import heroimg from '@/images/repair.jpg'

export default function HomePage() {
  return (
    <section id="home" className={styles.heroWrapper} style={{ marginTop: 0, paddingTop: 0}}>
      <Container>
        <Row className="align-items-center">
          {/* Left content */}
          <Col lg="6" className="mb-4 mb-lg-0">
            <h1 className="fw-normal mb-2" style={{ fontSize: "2.2rem" }}>
              Technology For Tomorrow
            </h1>
            <p className="mb-3" style={{ fontSize: "1.1rem" }}>
              Premium computer hardware, industrial RO water systems, and
              enterprise-grade security cameras. Backed by expert support and
              years of industry experience.
            </p>
            <div className="d-flex gap-2 flex-wrap">
              <Button color="dark" style={{ padding: "10px 24px", fontSize: "0.95rem" }} href="#products">
                Explore Products
              </Button>
              <Button outline color="light" style={{ padding: "10px 24px", fontSize: "0.95rem" }} href="#contact">
                Contact Us
              </Button>
            </div>
          </Col>
          
          {/* Right content */}
          <Col lg="6" className="text-center">
            <img 
              src={heroimg.src} 
              alt="repair man" 
              className="img-fluid rounded-3 shadow"
              style={{ 
                maxWidth: '90%', 
                height: 'auto',
                position: 'relative',
                zIndex: 2
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}