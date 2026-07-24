import InfoSvg from "./InfoSvg";
import logoImg from "/src/assets/logo.png";

export default function Header({ isOpen, handleOpen }) {
  return (
    <header>
      <div className="header-logo-title">
        <img src={logoImg} alt="" className="logo" width="40" height="40" />
        <h1>Project: Memory Card</h1>
      </div>
      <nav>
        <button
          type="button"
          className={`modal-control-button ${!isOpen ? "active" : "inactive"}`}
          onClick={() => handleOpen()}
        >
          <InfoSvg />
        </button>
      </nav>
    </header>
  );
}
