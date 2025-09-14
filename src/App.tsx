import "./App.css";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import GamePage from "./pages/GamePage";
import About from "./pages/About";
import DefaultPage from "./pages/DefaultPage";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/game" element={<GamePage />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<DefaultPage />} />
        </Routes>
      </BrowserRouter>
    </ChakraProvider>
  );
}

export default App;
