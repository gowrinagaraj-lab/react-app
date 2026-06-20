import { Link, Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";

function Nav() {
  return (
    <>
      <nav>
        <Link to="/home">Home</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default Nav;