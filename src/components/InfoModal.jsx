import { useEffect } from "react";

export default function InfoModal({
  isOpen,
  handleClose,
  isDebugEnabled,
  handleDebugToggle,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleClose]);

  const handleWrapperClick = (e) => {
    if (e.target === e.currentTarget) {
      console.log(e.target);
      handleClose();
    }
  };

  return (
    <div
      className="info-modal-wrapper"
      style={{ display: `${isOpen ? "flex" : "none"}` }}
      onClick={handleWrapperClick}
    >
      <div className="info-modal">
        <div className="modal-header">
          <h2>Memory Card</h2>
          <button
            type="button"
            className="modal-control-button active"
            onClick={() => handleClose()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              fill="#e3e3e3"
            >
              <path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
            </svg>
          </button>
        </div>
        <p>
          <strong>Memory Card</strong> is a simple game that involves selecting
          items from a list. The goal is to select all items from the list,
          while avoiding ones that have already been selected.
        </p>
        <p>Test your memory abilities with this game.</p>
        <p></p>
        <p>
          <label>
            <code>Dev Mode</code>: Enables visual debugging to help validate
            game logic.
            <span style={{ display: "block", margin: "1rem 0rem 0rem 1rem" }}>
              <input
                type="checkbox"
                checked={isDebugEnabled}
                onChange={(e) => handleDebugToggle(!isDebugEnabled)}
              />{" "}
              {isDebugEnabled ? "Enabled" : "Disabled"}
            </span>
          </label>
        </p>
      </div>
    </div>
  );
}
