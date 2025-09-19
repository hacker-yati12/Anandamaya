// src/pages/Contact.tsx
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div>
      <h1>📞 Contact Page</h1>
      <p>Get in touch with us.</p>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>
    </div>
  );
}
