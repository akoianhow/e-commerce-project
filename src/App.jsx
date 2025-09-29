import { Routes, Route } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <>
      <Routes>
        <Route inedex element={<HomePage />} />
        <Route path="/checkout" element={<div>CHECKOUT TEST</div>} />
      </Routes>
    </>
  );
}

export default App;
