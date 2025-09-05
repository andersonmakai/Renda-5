import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Simulador from "./components/Simulador";
import Buscar from "./components/Buscar";
import Favoritos from "./components/Favoritos";
import Anunciar from "./components/Anunciar";
import Conta from "./components/Conta";

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/anunciar" element={<Anunciar />} />
          <Route path="/conta" element={<Conta />} />
          <Route path="/simulador" element={<Simulador />} />
        </Routes>
      </main>
    </div>
  );
}
