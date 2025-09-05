import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Início" },
  { to: "/buscar", label: "Buscar" },
  { to: "/favoritos", label: "Favoritos" },
  { to: "/anunciar", label: "Anunciar" },
  { to: "/conta", label: "Conta" },
  { to: "/simulador", label: "Simular" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">🏠 Imóveis</div>
      <nav className="nav">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) =>
              `nav-btn ${isActive ? "active" : ""}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <footer className="sidebar-footer">
        <small>© {new Date().getFullYear()} Imóveis App</small>
      </footer>
    </aside>
  );
}
