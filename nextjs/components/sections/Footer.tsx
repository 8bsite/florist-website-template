/** footer: large brand mark built from three blocks, link columns, address and contacts, copyright and the Design: 8B credit (animation: scene:mark) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__mark" aria-hidden="true">
        <span className="ft__rect" />
        <span className="ft__bar" />
        <span className="ft__dome" />
      </div>
      <div className="ft__cols">
        <nav className="ft__col" aria-label="Footer">
          <p className="m-text-3">The shop</p>
          {" "}
          <a className="m-link-2" href="#season">On the bench</a>
          {" "}
          <a className="m-link-2" href="#work">Arrangements</a>
          {" "}
          <a className="m-link-2" href="#dusk">Dusk delivery</a>
          {" "}
          <a className="m-link-2" href="#standing">Standing orders</a>
        </nav>
        <nav className="ft__col" aria-label="More">
          <p className="m-text-3">Gatherings</p>
          {" "}
          <a className="m-link-2" href="#events">Events</a>
          {" "}
          <a className="m-link-2" href="#school">Night school</a>
          {" "}
          <a className="m-link-2" href="#notes">Dear Marigold</a>
          {" "}
          <a className="m-link-2" href="#faq">Questions</a>
        </nav>
        <div className="ft__col">
          <p className="m-text-3">Find us</p>
          <p>418 Whitaker Street<br />Savannah, GA 31401</p>
          <p className="m-text-8">Tue–Sat, 11 am to 9 pm</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+19120000000">(912) 000-0000</a>
        </div>
        <div className="ft__col">
          <p className="m-text-3">Write</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:orders@mothandmarigold.example">orders@mothandmarigold.example</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
        </div>
      </div>
      <div className="ft__base m-text-8">
        <p>© 2026 Moth &amp; Marigold, Savannah · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link-2" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
