'use client';
import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope
} from "react-icons/fa";
import { ImArrowUp } from "react-icons/im";

const footerData = {
  clinic: {
    name: "Tech Space Nepal",
   
    
    social: [
      { icon: <FaFacebookF />, link: "#" },
      { icon: <FaTwitter />, link: "#" },
      { icon: <FaInstagram />, link: "#" },
      { icon: <FaLinkedinIn />, link: "#" }
    ]
  },
  links: ["Home", "About", "Our Services", "Our Doctors", "News & Updates", "Contact us"],
  contact: {
    address: "Sisahaniya, Rapti-7, Dang",
    email: "info@bistapoliclinic.com",
    phone: "+01 234 567 88",
    locationCode: "RMW2+QH9, Sisahaniya 22400"
  },
  hours: {
    weekdays: "8:00 AM - 8:00 PM",
    saturday: "Closed"
  },
  emergency: {
    note: "Available 24/7",
    number: "+977 1 4123457"
  }
};

const Footer = () => {
  // Scroll to Top functionality
  useEffect(() => {
    const scrollBtn = document.getElementById("scrollToTopBtn");

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        scrollBtn.style.display = "flex";
      } else {
        scrollBtn.style.display = "none";
      }
    };

    scrollBtn.addEventListener("click", scrollToTop);
    window.addEventListener("scroll", toggleVisibility);

    toggleVisibility(); // initial check

    return () => {
      scrollBtn.removeEventListener("click", scrollToTop);
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <footer className="footer bg-primary text-white pt-5 mt-3 pb-3">
      <Container>
        <Row>
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">{footerData.clinic.name}</h5>
            <p>{footerData.clinic.description}</p>
            <div className="social-icons d-flex gap-2">
              {footerData.clinic.social.map((item, index) => (
                <a key={index} href={item.link} className="text-white fs-5">
                  {item.icon}
                </a>
              ))}
            </div>
          </Col>

          <Col md={2} sm={6} className="mb-4">
            <h5 className="footer-title">QUICK LINKS</h5>
            <ul className="list-unstyled">
              {footerData.links.map((link, index) => (
                <li key={index}>{link}</li>
              ))}
            </ul>
          </Col>

          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">CONTACT</h5>
            <p><FaMapMarkerAlt className="me-2" />{footerData.contact.address}</p>
            <p><FaEnvelope className="me-2" />{footerData.contact.email}</p>
            <p><FaPhoneAlt className="me-2" />{footerData.contact.phone}</p>
            <p><FaMapMarkerAlt className="me-2" />{footerData.contact.locationCode}</p>
          </Col>

          <Col md={4} sm={6}>
            <h5 className="footer-title">OPENING HOURS</h5>
            <p>Sunday-Friday: <span className="float-end">{footerData.hours.weekdays}</span></p>
            <p>Saturday: <span className="float-end">{footerData.hours.saturday}</span></p>
            <h6 className="mt-4">Emergency Services</h6>
            <p>{footerData.emergency.note}</p>
            <p className="fs-5 fw-bold">Call: {footerData.emergency.number}</p>

            {/* Scroll to Top Button */}
            <button id="scrollToTopBtn" className="scroll-to-top btn btn-light mt-3">
              <ImArrowUp />
            </button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;