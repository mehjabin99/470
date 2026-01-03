import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 15, background: "#0a3d62", color: "white" }}>
      <Link to="/" style={{ color: "white", marginRight: 15 }}>Login</Link>
      <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
    </nav>
  );
}
