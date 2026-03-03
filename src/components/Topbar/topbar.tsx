"use client";
import { useState, useEffect } from "react";
import {
  Container,
  Nav,
  Navbar,
  NavbarBrand,
  NavItem,
  NavLink,
} from "reactstrap";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { HiMenu } from "react-icons/hi";

export default function TopBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle scroll to section
  const scrollToSection = (sectionId: any) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; 
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
    closeDrawer();
  };

  // Update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'products', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = () => setIsOpen(!isOpen);
  const closeDrawer = () => setIsOpen(false);

  // Navigation items
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      <div className="fixed py-2" style={{ backgroundColor: '#016DB6', width: '100%', zIndex: 1000 }}>
        <Container>
          <Navbar
            className="px-3 px-md-4 py-2 bg-white shadow rounded-4 d-flex justify-content-between align-items-center"
            style={{ minHeight: '64px' }}
          >
            {/* Logo - Left */}
            <NavbarBrand href="/" className="fw-bold d-flex align-items-center gap-2 p-0">
              <img src="/ar_logo.jpg" alt="AR IT Solutions Logo" style={{ width: '32px', height: '32px'}}/>
              <h1 className="m-0 fs-6 fw-semibold d-none d-sm-block" style={{ color: 'inherit' }}>
                AR It Solutions
              </h1>
            </NavbarBrand>

            {/* Desktop Navigation - Center/Right */}
            <div className="d-none d-md-flex align-items-center gap-4">
              <Nav className="d-flex flex-row gap-3">
                {navItems.map((item) => (
                  <NavItem key={item.id}>
                    <NavLink 
                      href={`#${item.id}`}
                      className="px-2"
                      style={{ 
                        color: activeSection === item.id ? '#016DB6' : '#212529',
                        fontWeight: activeSection === item.id ? '600' : '400',
                        cursor: 'pointer'
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                    >
                      {item.label}
                    </NavLink>
                  </NavItem>
                ))}
              </Nav>
              
              {/* Social Icons */}
              <div className="d-flex gap-2">
                <SocialIcon href="#" icon={<FaFacebookF size={15} />} />
                <SocialIcon href="#" icon={<FaInstagram size={15} />} />
              </div>
            </div>

            {/* Mobile: Social Icons + Menu Button */}
            <div className="d-flex align-items-center gap-2 d-md-none">
              <div className="d-flex gap-1">
                <SocialIcon href="#" icon={<FaFacebookF size={14} />} />
                <SocialIcon href="#" icon={<FaInstagram size={14} />} />
              </div>
              <button 
                onClick={toggleDrawer}
                className="btn p-1 d-flex align-items-center justify-content-center"
                style={{ 
                  width: '38px', 
                  height: '38px', 
                  borderRadius: '10px',
                  backgroundColor: '#f8f9fa',
                  border: '1px solid #e9ecef'
                }}
                aria-label="Menu"
              >
                <HiMenu size={22} color="#016DB6" />
              </button>
            </div>
          </Navbar>
        </Container>
      </div>

      {/* Drawer Overlay */}
      {isOpen && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ 
            backgroundColor: 'rgba(0,0,0,0.3)', 
            zIndex: 1040,
            backdropFilter: 'blur(2px)'
          }}
          onClick={closeDrawer}
        />
      )}

      {/* Compact Right Side Drawer - Reduced width */}
      <div 
        className="position-fixed top-0 h-100 bg-white shadow"
        style={{ 
          right: 0,
          width: 'min(240px, 65vw)', // Reduced from 280px to 240px
          zIndex: 1050,
          transition: 'transform 0.25s ease-out',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          borderTopLeftRadius: '16px', // Slightly reduced
          borderBottomLeftRadius: '16px',
          overflow: 'hidden'
        }}
      >
        {/* Drawer Header */}
        <div style={{ 
          background: 'linear-gradient(135deg, #016DB6 0%, #0071BB 50%, #01A7E1 100%)',
          padding: '16px 16px' // Reduced padding
        }}>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="text-white m-0 fw-semibold" style={{ fontSize: '1rem' }}>Menu</h5>
            <button 
              onClick={closeDrawer}
              className="btn p-0 border-0 text-white"
              style={{ fontSize: '22px', lineHeight: 1 }}
              aria-label="Close menu"
            >
              <IoClose />
            </button>
          </div>
        </div>
        
        {/* Drawer Navigation - No arrows */}
        <div className="py-1">
          <Nav className="flex-column">
            {navItems.map((item, index) => (
              <NavItem key={item.id} className="border-bottom border-light">
                <NavLink 
                  href={`#${item.id}`}
                  className="d-block text-dark py-3 px-4"
                  style={{ 
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    backgroundColor: activeSection === item.id ? '#f0f7ff' : 'transparent',
                    color: activeSection === item.id ? '#016DB6' : '#212529',
                    fontWeight: activeSection === item.id ? '500' : '400',
                    borderLeft: activeSection === item.id ? '3px solid #016DB6' : '3px solid transparent',
                    cursor: 'pointer'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f0f7ff';
                    e.currentTarget.style.color = '#016DB6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = activeSection === item.id ? '#f0f7ff' : 'transparent';
                    e.currentTarget.style.color = activeSection === item.id ? '#016DB6' : '#212529';
                  }}
                >
                  {item.label}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
        </div>
      </div>
    </>
  );
}

// Social Icon Component
const SocialIcon = ({ href, icon, label }: any) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <a 
      href={href} 
      className="d-flex align-items-center justify-content-center"
      style={{ 
        width: '34px', 
        height: '34px', 
        borderRadius: '10px',
         backgroundColor: '#f8f9fa',
        color: '#016DB6',
        border: '1px solid #e9ecef',
        transition: 'all 0.2s',
        textDecoration: 'none',
        ...(isHovered && {
          backgroundColor: '#016DB6',
          color: 'white',
          border: 'none'
        })
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {icon}
    </a>
  );
};