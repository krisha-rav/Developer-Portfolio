import React from "react";
import "../CSS/footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-content">

        <p>
          Designed & Built by <span>Krisha</span>
        </p>

        <p>
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;