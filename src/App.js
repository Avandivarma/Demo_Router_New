import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import "./App.css";

function App() {
  return (
    <div className="app" basename="/Demo_Router_New">
      <header className="site-header">
        <div className="container header-inner">
          <h1 className="brand">MySite</h1>

          <nav className="main-nav">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/*" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">
          <small>© {new Date().getFullYear()} MySite — Built with React</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
