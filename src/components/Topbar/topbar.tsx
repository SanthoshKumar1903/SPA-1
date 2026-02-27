"use client";
import { useState } from "react";
import {
  Collapse,
  Container,
  Nav,
  Navbar,
  NavbarBrand,
  NavbarToggler,
  NavItem,
  NavLink,
} from "reactstrap";
import styles from "./topbar.module.css";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function TopBar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="fixed py-2" style={{ backgroundColor: '#3d8bff', marginBottom: 0, paddingBottom: 0 }}>
      <Container>
        <Navbar
          expand="lg"
          className="px-4 py-2 bg-white shadow rounded-5"
        >
          <NavbarBrand href="/" className="fw-bold">
            Logo
          </NavbarBrand>
            <div className="d-flex align-items-center gap-2">
            {/* Social Icons for all screens */}
            <div className="d-flex gap-2 me-2">
              <a 
                href="#" 
                className="text-primary d-flex align-items-center justify-content-center"
                style={{ 
                  width: '35px', 
                  height: '35px', 
                  borderRadius: '50%',
                  backgroundColor: '#f0f2f5',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#a6c7f9';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f0f2f5';
                  e.currentTarget.style.color = '#0d6efd';
                }}
                aria-label="Facebook"
              >
                <FaFacebookF size={16} />
              </a>
              <a 
                href="#" 
                className="text-primary d-flex align-items-center justify-content-center"
                style={{ 
                  width: '35px', 
                  height: '35px', 
                  borderRadius: '50%',
                  backgroundColor: '#f0f2f5',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#f7a4b4';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f0f2f5';
                  e.currentTarget.style.color = '#e4405f';
                }}
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
            </div>
            <NavbarToggler onClick={toggle} className="border-0 shadow-none" />
          </div>

          <Collapse isOpen={isOpen} navbar>
            <Nav className="ms-auto mt-3 mt-lg-0 flex-column flex-lg-row">
              <NavItem>
                <NavLink href="#">Home</NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="#">About</NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="#">Services</NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="#">Products</NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="#">Contact</NavLink>
              </NavItem>
            </Nav>
          </Collapse>
        </Navbar>
      </Container>
    </div>
  );
}
