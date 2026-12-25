import { Link } from "react-router";
import { Gamepad2 } from "lucide-react";
import "../../store.css";
export default function Header() {
  return (
    <header className="nf">
      <nav>
        <Link to="/" className="mark">
          <Gamepad2 />
          Neva<span>Find</span>
        </Link>
        <Link to="/category">Shop</Link>
        <Link to="/games">Games</Link>
        <Link to="/guides">Guides</Link>
        <Link to="/deals">Deals</Link>
        <Link className="merch-nav" to="/merch">Merch</Link>
      </nav>
    </header>
  );
}
