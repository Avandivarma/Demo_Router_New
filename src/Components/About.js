import { Link, Outlet } from "react-router-dom";

export default function About() {
  return (
    <section className="page page-about">
      <h2>About Us</h2>
      <p>
        We build simple demo apps to help you learn React routing, components,
        and styling. This site is a starting template — customize it any way
        you like.
      </p>

      <div className="about-inner">
        <div>
          <h3>Our Mission</h3>
          <p>
            Make front-end development approachable and practical with focused
            examples and clear code.
          </p>
        </div>

        <aside className="about-nav">
          <h4>Quick links</h4>
          <ul>
            <li><Link to="/about/team">Team</Link></li>
            <li><Link to="/about/company">Company</Link></li>
          </ul>
        </aside>
      </div>

      {/* If you later add nested child routes, they will render here */}
      <Outlet />
    </section>
  );
}
