import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        &copy; {year} Vijaya Lakshmi R. All rights reserved.
      </p>

      <nav aria-label="Social links">
        <a
          href="https://github.com/vj-2406"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/vj-undefined-b1980a430/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </nav>
    </footer>
  );
}

export default Footer;