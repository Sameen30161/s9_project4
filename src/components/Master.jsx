import { Link,useLocation } from "react-router-dom";
import "./styles.css";

function Master() {
  const location = useLocation();
  const course = location.state?.course || localStorage.getItem("course");
  return (
    <div className="home-page">

      <div className="links">
        <Link to="/">Main</Link>
        <Link to="/home" state={{ course: "ABCD"}}>Home</Link>
        <Link to="/about" state={{ course: "CSE" }}>About</Link>
        <Link to="/contact" state={{ course: "Hello!!!"}}>Contact</Link>
      </div>

      <div className="hero">
        <h1>This is the main page u know!!!!</h1>
      </div>
        <p>I say....{ course }</p>
    </div>
  );
}

export default Master;
