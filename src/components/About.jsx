 import { Link,useLocation } from "react-router-dom";

import "./styles.css";

function About() {
  const location = useLocation();
  const course = location.state?.course || localStorage.getItem("course");
  return (
    <div className="home-page">

      {/* Navbar */}
      <div className="links">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <h1>
          About <span>Us</span>
        </h1>
        <p>
          We create modern, clean and responsive <br />
          web experiences with passion.
        </p>
        <p>I belong to.....{ course }</p>
      </div>

    </div>
  );
}

export default About;
