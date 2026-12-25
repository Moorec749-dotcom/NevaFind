import { Link } from "react-router";
export default function Footer() {
  return (
    <footer className="nf">
      <nav aria-label="Site information">
        {["About", "Contact", "Rewards", "Privacy", "Terms", "Fashion"].map(
          (x) => (
            <Link key={x} to={"/" + x.toLowerCase()}>
              {x}
            </Link>
          ),
        )}
      </nav>
      <nav aria-label="NevaFind social profiles">
        <a
          href="https://www.facebook.com/share/1ChzxMzZuP/?mibextid=wwXIfr"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
        <a
          href="https://www.instagram.com/neva.find/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
        <a
          href="https://www.tiktok.com/@nevafindgaming"
          target="_blank"
          rel="noopener noreferrer"
        >
          TikTok
        </a>
      </nav>
      <button
        type="button"
        style={{ textDecoration: "underline", minHeight: 44 }}
        onClick={() => window.dispatchEvent(new window.CustomEvent("nf-preferences"))}
      >
        Cookie preferences
      </button>
      <p>
        © NevaFind · As an Amazon Associate I earn from qualifying purchases. We
        may also earn commissions from eBay and other partners.
      </p>
    </footer>
  );
}
