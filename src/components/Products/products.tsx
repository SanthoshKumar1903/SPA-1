"use client";
import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "reactstrap";

// Import images
import speakerImage from "@/images/speaker.webp";
import cableImage from "@/images/cable.jpg";
import standImage from "@/images/stand.webp";
import digitalBoardImage from "@/images/digital.jpg";
import cameraImage from "@/images/camera.webp";
import processorImage from "@/images/processor.jpg";
import ramImage from "@/images/ram.jpeg";
import hardDriveImage from "@/images/hard drive.jpg";
import motherboardImage from "@/images/mother.jpg";
import powerSupplyImage from "@/images/smps.webp";
import gpuImage from "@/images/gpu.jpg";
import coolingSystemImage from "@/images/cooling.webp";

const products = [
  {
    name: "Speaker",
    description: "Professional-grade audio systems with Dolby Atmos support, including Bluetooth bookshelf speakers, portable PA systems, and 7.1 surround sound setups.",
    specs: "15+ models (2.1 Channel to 9.2.4 Dolby Atmos, 50W-1000W RMS)",
    services: "3-year warranty with free driver replacements, acoustic calibration services, and on-site repair for commercial installations.",
    image: speakerImage
  },
  {
    name: "Cable",
    description: "Premium shielded cables including HDMI 2.1 (8K/120Hz), USB4 40Gbps, Cat8 Ethernet, and optical audio cables with gold-plated connectors.",
    specs: "Lengths: 0.5m-15m | Bulk spool options (100m+) | Custom termination types",
    services: "Cable certification testing, custom length manufacturing, and enterprise cable management solutions with lifetime conductivity guarantee.",
    image: cableImage
  },
  {
    name: "Stand",
    description: "Ergonomic aluminum and steel mounting solutions with pneumatic height adjustment, cable routing channels, and VESA compatibility.",
    specs: "Load capacity: 5kg-150kg | Height ranges: 60cm-210cm | 25+ mounting patterns",
    services: "Professional installation including wall mounting, seismic bracing, and annual maintenance packages with rust protection.",
    image: standImage
  },
  {
    name: "Digital Board",
    description: "4K interactive displays with multi-touch support (20-point simultaneous), integrated video conferencing, and real-time collaboration software.",
    specs: "Sizes: 55-98 | Capacitive/resistive models | Mobile cart-mounted options",
    services: "On-site calibration, enterprise software integration (MS Teams/Zoom), and 24/7 remote technical support with next-business-day replacement.",
    image: digitalBoardImage
  },
  {
    name: "Camera",
    description: "4K PTZ conference cameras with AI tracking, night vision security drones, and broadcast-grade streaming equipment with ND filters.",
    specs: "Resolution: 1080p-8K | Lens: Fixed 85° to 360° panoramic | POE/WiFi/5G models",
    services: "Video system design consultation, CCTV monitoring setup, and firmware update subscriptions with security patching.",
    image: cameraImage
  },
  {
    name: "Processor",
    description: "Latest-gen CPUs including Intel Core i9-14900K, AMD Ryzen 9 7950X, and Xeon workstation processors with liquid cooling compatibility.",
    specs: "Cores: 6-64 | Clock: 3.5GHz-5.8GHz | TDP: 65W-350W | Socket: LGA1700/AM5",
    services: "Overclocking optimization, thermal validation testing, and enterprise cluster configuration with ECC memory support.",
    image: processorImage
  },
  {
    name: "RAM",
    description: "High-performance DDR5 modules with RGB lighting, ECC correction, and XMP 3.0 profiles for extreme overclocking capabilities.",
    specs: "Kits: 16GB-256GB | Speeds: 4800MHz-8000MHz | Form Factors: DIMM/SODIMM",
    services: "XMP profile optimization, quad-channel configuration support, and lifetime advance replacement warranty.",
    image: ramImage
  },
  {
    name: "Hard Drive",
    description: "Enterprise-grade storage including 22TB HDDs, PCIe 5.0 NVMe SSDs, and RAID-optimized NAS drives with hardware encryption.",
    specs: "HDD: 1TB-22TB | SSD: 250GB-8TB | Form Factors: 2.5/3.5/M.2/U.2",
    services: "Secure data sanitization, RAID array configuration, and 5-year data recovery guarantee with clean room services.",
    image: hardDriveImage
  },
  {
    name: "Motherboard",
    description: "Extended ATX platforms with Thunderbolt 4 support, 10G LAN, PCIe 5.0 x16 slots, and server-grade power delivery systems.",
    specs: "Chipsets: Z790/X670E/TRX50 | Form Factors: ATX/E-ATX/SSI-EEB",
    services: "BIOS recovery services, component-level diagnostics, and custom firmware flashing for specialized applications.",
    image: motherboardImage
  },
  {
    name: "Power Supply",
    description: "80Plus Titanium certified units with fully modular cables, digital monitoring, and redundant server PSU configurations.",
    specs: "Wattage: 550W-2000W | Phases: 6-16 | Efficiency: 92-96% | 110-240V auto-switching",
    services: "Load testing, custom sleeved cable kits, and enterprise PSU maintenance contracts with quarterly inspections.",
    image: powerSupplyImage
  },
  {
    name: "GPU",
    description: "NVIDIA RTX 4090 Founders Edition, AMD Radeon RX 7900 XTX, and Quadro RTX A6000 workstation GPUs with vapor chamber cooling.",
    specs: "VRAM: 12GB-48GB | Bus: 192-bit-384-bit | Outputs: 4xDP 2.1/HDMI 2.1a",
    services: "DLSS/FSR optimization, multi-GPU NVLink configuration, and industrial GPU reballing services.",
    image: gpuImage
  },
  {
    name: "Cooling System",
    description: "Custom loop liquid cooling kits with D5 pumps, 420mm radiators, and industrial-grade immersion cooling solutions for data centers.",
    specs: "Air: 120mm-200mm fans | AIO: 240-420mm | Liquid: PETG/acrylic tubing kits",
    services: "Thermal imaging analysis, coolant maintenance programs, and data center cooling audits with CFD modeling.",
    image: coolingSystemImage
  }
];

const ProductPreview = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("specs");
  const [autoPlay, setAutoPlay] = useState(true);
  const timerRef = useRef<any>(null);

  // Auto advance effect
  useEffect(() => {
    if (autoPlay) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
      }, 5000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [autoPlay]);

  const next = () => {
    setActiveIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setActiveIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const goToIndex = (index: any) => {
    setActiveIndex(index);
  };

  const toggleDrawer = () => {
    const newState = !isDrawerOpen;
    setIsDrawerOpen(newState);
    setAutoPlay(!newState); // Stop auto-play when drawer opens
  };

  const handleTabChange = (tab: any) => {
    setActiveTab(tab);
  };

  return (
    <section id="products" className="py-5 bg-white">
      <Container>
        {/* Header */}
        <Row className="mb-4 text-center">
          <Col>
            <h2 className="fw-semibold mb-1" style={{ fontSize: "1.75rem", color: "#1e293b" }}>
              Our <span style={{ color: "#3d8bff" }}>Products</span>
            </h2>
            <p className="text-secondary small" style={{ maxWidth: "500px", margin: "0 auto" }}>
              Premium hardware components and peripherals
            </p>
          </Col>
        </Row>

        {/* Main Product Display */}
        <div className="position-relative">
          {/* Image Section */}
          <div 
            className="bg-light rounded-4 d-flex align-items-center justify-content-center mx-auto"
            style={{ 
              height: isDrawerOpen ? "300px" : "400px",
              maxWidth: "800px",
              margin: "0 auto",
              background: "#f8fafc",
              border: "1px solid #e9ecef",
              boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
              transition: "height 0.3s ease"
            }}
          >
            <img
              src={products[activeIndex].image.src}
              alt={products[activeIndex].name}
              style={{ 
                maxHeight: isDrawerOpen ? "260px" : "360px",
                maxWidth: "90%",
                objectFit: "contain",
                transition: "max-height 0.3s ease"
              }}
            />
          </div>

          {/* Navigation Arrows - Always visible */}
          <button 
            onClick={prev}
            className="position-absolute top-50 start-0 btn btn-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center"
            style={{ width: "48px", height: "48px", zIndex: 10, marginLeft: "10px", fontSize: "1.8rem", fontWeight: "bold", lineHeight: "48px", padding: 0 }}
          >
            <span style={{ display: "block", marginTop: "-8px"}}>←</span>
          </button>
          <button 
            onClick={next}
            className="position-absolute top-50 end-0 btn btn-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center"
            style={{ width: "48px", height: "48px", zIndex: 10, marginRight: "10px", fontSize: "1.8rem", fontWeight: "bold", lineHeight: "48px", padding: 0 }}
          >
            <span style={{ display: "block", marginTop: "-8px"}}>→</span>
          </button>
        </div>

        {/* Product Name & Peek Bar */}
        <div className="mt-4 text-center">
          <h3 className="h3 fw-bold mb-2" style={{ color: "#1e293b" }}>
            {products[activeIndex].name}
          </h3>
          
          {/* Peek View - Always visible */}
          {!isDrawerOpen && (
            <div className="bg-light p-3 rounded-3 mx-auto" style={{ maxWidth: "600px" }}>
              <p className="mb-2 text-dark" style={{ fontSize: "1rem" }}>
                {products[activeIndex].description.substring(0, 100)}...
              </p>
              <button 
                onClick={toggleDrawer}
                className="btn btn-link text-primary p-0 fw-medium"
                style={{ textDecoration: "none" }}
              >
                See full specs & services →
              </button>
            </div>
          )}
        </div>

        {/* Drawer - Slides down when open */}
        {isDrawerOpen && (
          <div className="mt-3 mx-auto" style={{ maxWidth: "800px" }}>
            {/* Tabs */}
            <div className="d-flex gap-2 mb-3 border-bottom">
              <button
                onClick={() => handleTabChange("specs")}
                className={`btn btn-link px-3 py-2 fw-medium ${
                  activeTab === "specs" ? "text-primary border-bottom border-primary" : "text-secondary"
                }`}
                style={{ textDecoration: "none", borderRadius: 0 }}
              >
                Specifications
              </button>
              <button
                onClick={() => handleTabChange("services")}
                className={`btn btn-link px-3 py-2 fw-medium ${
                  activeTab === "services" ? "text-primary border-bottom border-primary" : "text-secondary"
                }`}
                style={{ textDecoration: "none", borderRadius: 0 }}
              >
                Services
              </button>
              <button
                onClick={() => handleTabChange("full")}
                className={`btn btn-link px-3 py-2 fw-medium ${
                  activeTab === "full" ? "text-primary border-bottom border-primary" : "text-secondary"
                }`}
                style={{ textDecoration: "none", borderRadius: 0 }}
              >
                Full Description
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-light p-4 rounded-3">
              {activeTab === "specs" && (
                <div>
                  <h4 className="h6 fw-bold mb-3" style={{ color: "#3d8bff" }}>Technical Specifications</h4>
                  <p className="mb-0" style={{ fontSize: "0.95rem", color: "#475569", lineHeight: "1.6" }}>
                    {products[activeIndex].specs}
                  </p>
                </div>
              )}
              
              {activeTab === "services" && (
                <div>
                  <h4 className="h6 fw-bold mb-3" style={{ color: "#3d8bff" }}>Services & Support</h4>
                  <p className="mb-0" style={{ fontSize: "0.95rem", color: "#475569", lineHeight: "1.6" }}>
                    {products[activeIndex].services}
                  </p>
                </div>
              )}
              
              {activeTab === "full" && (
                <div>
                  <h4 className="h6 fw-bold mb-3" style={{ color: "#3d8bff" }}>Full Description</h4>
                  <p className="mb-0" style={{ fontSize: "0.95rem", color: "#475569", lineHeight: "1.6" }}>
                    {products[activeIndex].description}
                  </p>
                </div>
              )}
            </div>

            {/* Close Drawer Button */}
            <div className="text-center mt-3">
              <button 
                onClick={toggleDrawer}
                className="btn btn-outline-secondary btn-sm rounded-pill px-4"
              >
                Show Less ↑
              </button>
            </div>
          </div>
        )}

        {/* Thumbnail Navigation */}
        <Row className="mt-5">
          <Col className="d-flex justify-content-center gap-2 flex-wrap">
            {products.map((product, index) => (
              <div
                key={index}
                onClick={() => goToIndex(index)}
                className={`rounded-3 p-2 text-center transition-all ${
                  activeIndex === index ? "border border-primary" : "border border-transparent opacity-70"
                }`}
                style={{ 
                  background: "#f8f9fa",
                  cursor: "pointer",
                  borderColor: activeIndex === index ? "#3d8bff" : "#e9ecef",
                  width: "80px",
                  transition: "all 0.2s ease"
                }}
              >
                <div className="d-flex align-items-center justify-content-center mb-1" style={{ height: "40px" }}>
                  <img
                    src={product.image.src}
                    alt={product.name}
                    style={{ maxHeight: "30px", maxWidth: "30px", objectFit: "contain" }}
                  />
                </div>
                <div className="small fw-medium" style={{ fontSize: "0.65rem", color: "#475569" }}>
                  {product.name}
                </div>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ProductPreview;