import { Link,useLocation } from "react-router-dom";
import "./styles.css";

function Contact() {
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

      {/* Content */}
      <div className="hero">
        <h1>Contact <span>Me</span></h1>
        <p>
          📛 Name: Sameen <br />
          📍 Location: Hyderabad, India <br />
          📧 Email: sameen@email.com <br />
          📞 Phone: +91 9XXXXXXXXX
        </p>
        <p>I say....{ course }</p>
      </div>

    </div>
  );
}

export default Contact;
