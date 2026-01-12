import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";
import logo from "../../assets/edusitylogo.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };
    

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMobileMenu(!mobileMenu);
  };

  const closeMenu = () => {
    setMobileMenu(false);
  };

  return (
    <nav className={`navbar ${sticky ? "dark-nav" : ""}`}>
      <div className="nav-logo">
        <img src={logo} alt="Edusity Logo" />
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-menu ${mobileMenu ? "mobile-menu-active" : ""}`}>
        <li onClick={closeMenu}>
          <Link 
            to="hero" 
            smooth={true} 
            duration={100} 
            offset={0}
            spy={true}
            easing="easeOutCubic"
          >
            Home
          </Link>
        </li>
        <li onClick={closeMenu}>
          <Link 
            to="program" 
            smooth={true} 
            duration={100} 
            offset={-80}
            spy={true}
            easing="easeOutCubic"
          >
            Program
          </Link>
        </li>
        <li onClick={closeMenu}>
          <Link 
            to="about" 
            smooth={true} 
            duration={100} 
            offset={-80}
            spy={true}
            easing="easeOutCubic"
          >
            About us
          </Link>
        </li>
        <li onClick={closeMenu}>
          <Link 
            to="campus" 
            smooth={true} 
            duration={100} 
            offset={-80}
            spy={true}
            easing="easeOutCubic"
          >
            Campus
          </Link>
        </li>
        <li onClick={closeMenu}>
          <Link 
            to="testimonials" 
            smooth={true} 
            duration={100} 
            offset={-80}
            spy={true}
            easing="easeOutCubic"
          >
            Testimonials
          </Link>
        </li>
        <li onClick={closeMenu}>
          <Link 
            to="contact" 
            smooth={true} 
            duration={100} 
            offset={-80}
            spy={true}
            easing="easeOutCubic"
          >
            <button className="nav-btn">Contact us</button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;