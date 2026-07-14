import { useEffect, useState } from "react";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { Link as ScrollLink } from "react-scroll";
import {
  Link as RouterLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const goToSection = (section) => {
    closeMenu();

    if (location.pathname !== "/") {
      navigate("/", {
        state: {
          scrollTo: section,
        },
      });
    }
  };

  const NavItem = ({ to, children }) => {
    if (location.pathname === "/") {
      return (
        <ScrollLink
          to={to}
          spy={true}
          smooth={true}
          offset={-80}
          duration={600}
          activeClass="active-link"
          onClick={closeMenu}
        >
          {children}
        </ScrollLink>
      );
    }

    return (
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          goToSection(to);
        }}
      >
        {children}
      </a>
    );
  };

  return (
    <>
      {menuOpen && (
        <div
          className="menu-overlay"
          onClick={closeMenu}
        ></div>
      )}

      <header
        className={`navbar ${scrolled ? "scrolled" : ""}`}
      >
        <div className="logo">
          <RouterLink
            to="/"
            onClick={closeMenu}
          >
            NEW RICH FASHIONS
          </RouterLink>
        </div>

        <ul
          className={`nav-links ${
            menuOpen ? "active" : ""
          }`}
        >
          <li>
            <NavItem to="home">HOME</NavItem>
          </li>

          <li>
            <NavItem to="services">SERVICES</NavItem>
          </li>

          <li>
            <NavItem to="about">OUR WORK</NavItem>
          </li>

          <li>
            <NavItem to="testimonials">
              REVIEWS
            </NavItem>
          </li>

          <li>
            <NavItem to="contact">CONTACT</NavItem>
          </li>

          <li>
            <RouterLink
              to="/gallery"
              onClick={closeMenu}
            >
              GALLERY
            </RouterLink>
          </li>
        </ul>

        <div className="icons">
          <FiSearch />
          <FiUser />
          <FiHeart />
          <FiShoppingBag />
        </div>

        <div
          className="menu-icon"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </div>
      </header>
    </>
  );
};

export default Navbar;