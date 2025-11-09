import React, { useEffect, useState } from "react";
import { IoIosSettings } from "react-icons/io";
import { FaBars, FaTimes } from "react-icons/fa";

export default function LeftSidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") setOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        className="mobile-menu-btn"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <div
        className={`sidebar-overlay ${open ? "visible" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

  
      <aside className={`left-sidebar ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="logo-row">
          <div className="logo-mark">★</div>
          <div className="logo-text">LOGO</div>
        </div>

        <nav className="nav" aria-label="Main navigation">
          <button className="nav-item">+ New Project</button>
          <button className="nav-item">Search In Project</button>
          <button className="nav-item">Archived Projects</button>

          <div className="projects-title">Your Projects</div>
          <ul className="projects-list">
            <li className="project active">
              Project 1 <span className="tag">Tag 1</span>
              <div className="meta">Nov 9</div>
            </li>
            <li className="project">
              Project 2 <span className="tag">Tag 2</span>
              <div className="meta">Nov 9</div>
            </li>
          </ul>
        </nav>

        <div className="profile">
          User Profile <span className="settings-icon"><IoIosSettings /></span>
        </div>
      </aside>
    </>
  );
}
