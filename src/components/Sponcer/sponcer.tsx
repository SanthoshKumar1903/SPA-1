'use client'
import React, { useEffect, useRef } from "react";

interface ImageType {
  src: string;
  width?: number;
  height?: number;
}

import Vetri from "@/images/vetri.png";
import WSC from "@/images/westayclose.png";
import Adhyapana from "@/images/adhyapana.png";
import Budha from "@/images/Buddhabowl.png";
import DE from "@/images/dharshini.png";
import HM from "@/images/hostminute.png";

const images: ImageType[] = [Vetri, WSC, Adhyapana, Budha, DE, HM];

const Sponser: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollSpeed = 1; // pixels per frame

    const scroll = () => {
      if (!scrollContainer) return;
      
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += scrollSpeed;
      }
      
      animationRef.current = requestAnimationFrame(scroll);
    };

    animationRef.current = requestAnimationFrame(scroll);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Duplicate images for seamless loop
  const duplicatedImages: ImageType[] = [...images, ...images, ...images];

  return (
    <div style={{ 
      backgroundColor: '#016DB6',
      padding: '50px 0',
      overflow: 'hidden'
    }}>
      <div style={{ width: '90%', margin: '0 auto' }}>
        <h2 style={{ 
          textAlign: 'center', 
          color: 'white', 
          fontSize: '2rem',
          marginBottom: '40px',
          fontWeight: 600
        }}>
          Our Clients
        </h2>

        {/* Infinite Scroll Container */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            overflowX: 'hidden',
            gap: '40px',
            padding: '20px 0',
            scrollBehavior: 'auto',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {duplicatedImages.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              style={{
                flex: '0 0 auto',
                width: '180px',
                height: '100px',
                backgroundColor: 'white',
                cursor: "default",
                borderRadius: '12px',
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                transition: 'transform 0.3s, box-shadow 0.3s'
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
              }}
            >
              <img 
                src={image.src} 
                alt={`Client ${index % images.length + 1}`}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain'
                }} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sponser;