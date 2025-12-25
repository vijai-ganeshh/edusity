import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";
import logo from "../../assets/edusitylogo.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${sticky ? "dark-nav" : ""}`}>
      <div className="nav-logo">
        <img src={logo} alt="Edusity Logo" />
      </div>

      <ul className="nav-menu">
        <li>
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
        <li>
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
        <li>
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
        <li>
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
        <li>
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
        <li>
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