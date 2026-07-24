import FooterLinkUL from "./FooterLinkUL";
import FooterLogoAndSocials from "./FooterLogoAndSocials";

export default function Footer() {
  return (
    <footer>
      <FooterLogoAndSocials />
      <div className="footer-list-container">
        <FooterLinkUL listLabel="Projects" nItems={10} />
        <FooterLinkUL listLabel="Resources" nItems={5} />
        <FooterLinkUL listLabel="Company" nItems={7} />
        <FooterLinkUL listLabel="Contact us" nItems={3} />
      </div>
      <p>
        <strong>Project: Memory Card</strong>&nbsp;is a part of&nbsp;
        <a href="https://www.theodinproject.com/lessons/node-path-react-new-memory-card">
          The Odin Project | JavaScript path
        </a>{" "}
        curriculum.
      </p>
    </footer>
  );
}
