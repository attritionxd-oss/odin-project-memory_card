import { useState } from "react";
import "/src/styles/App.css";
import Header from "/src/components/Header";
import Footer from "/src/components/Footer";
import Main from "/src/components/Main";

function App() {
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(false);
  return (
    <>
      <Header
        isOpen={isWelcomeOpen}
        handleOpen={() => setIsWelcomeOpen(true)}
      />
      <Main />
      <Footer />
    </>
  );
}

export default App;
