import { NavLink } from "react-router-dom";
import {
    FaChartPie,
    FaUsers,
    FaFolderOpen,
    FaLaptop,
    FaExchangeAlt,
    FaCubes,
    FaExternalLinkAlt,
    FaTimes
} from "react-icons/fa";

const NAV_ITEMS = [
    { to: "/", label: "Dashboard", icon: FaChartPie, end: true },
    { to: "/assets", label: "Assets", icon: FaLaptop },
    { to: "/employees", label: "Employees", icon: FaUsers },
    { to: "/allocations", label: "Allocations", icon: FaExchangeAlt },
    { to: "/categories", label: "Categories", icon: FaFolderOpen }
];

function Sidebar({ isOpen, onClose }) {
    return (
        <>
            <div
                className={`ams-sidebar-backdrop ${isOpen ? "open" : ""}`}
                onClick={onClose}
            />

            <aside className={`ams-sidebar ${isOpen ? "open" : ""}`}>
                <div className="d-flex align-items-center justify-content-between">
                    <NavLink to="/" className="ams-brand flex-grow-1" onClick={onClose}>
                        <div className="ams-brand-icon">
                            <FaCubes />
                        </div>
                        <div>
                            <div className="fw-bold text-white" style={{ fontSize: "1.05rem", lineHeight: 1.15 }}>
                                AssetFlow
                            </div>
                            <div style={{ fontSize: "0.73rem", color: "var(--ams-muted)" }}>
                                Enterprise AMS
                            </div>
                        </div>
                    </NavLink>

                    <button
                        type="button"
                        className="btn btn-sm text-secondary d-lg-none mb-3"
                        onClick={onClose}
                        aria-label="Close sidebar"
                    >
                        <FaTimes />
                    </button>
                </div>

                <div className="ams-nav-label">Workspace</div>

                <nav className="d-flex flex-column">
                    {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `ams-nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={16} />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="ams-sidebar-footer">
                    <div className="ams-nav-label px-1">Developer</div>
                    <a
                        href="http://localhost:8080/swagger-ui.html"
                        target="_blank"
                        rel="noreferrer"
                        className="ams-nav-link"
                    >
                        <FaExternalLinkAlt size={14} />
                        <span>Swagger API Docs</span>
                    </a>

                    <div
                        className="mt-3 px-2 py-2 rounded-3"
                        style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid var(--ams-border)",
                            fontSize: "0.75rem",
                            color: "var(--ams-muted)"
                        }}
                    >
                        <div className="fw-semibold text-white">Spring Boot + React</div>
                        <div>PostgreSQL Connected</div>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
