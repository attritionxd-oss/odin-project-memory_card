import { useState } from "react";
import "/src/styles/App.css";
import "/src/styles/modal.css";
import Header from "/src/components/Header";
import Footer from "/src/components/Footer";
import Game from "/src/components/Game";
import InfoModal from "./components/InfoModal";

function App() {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isDebugEnabled, setIsDebugEnabled] = useState(false);
  return (
    <>
      <Header isOpen={isInfoOpen} handleOpen={() => setIsInfoOpen(true)} />
      <InfoModal
        isOpen={isInfoOpen}
        handleClose={() => setIsInfoOpen(false)}
        isDebugEnabled={isDebugEnabled}
        handleDebugToggle={setIsDebugEnabled}
      />
      <Game isDebugEnabled={isDebugEnabled} />
      <Footer />
    </>
  );
}

export default App;
