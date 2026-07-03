import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import MagneticButton from "./MagneticButton";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
        scrolled ? "bg-ink/80 backdrop-blur-lg border-b border-ink-border" : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <NavLink to="/" className="font-display text-lg font-semibold tracking-tight text-bone">
          Aditya<span className="text-signal">.</span>dev
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative font-mono text-sm transition-colors duration-300 ${
                  isActive ? "text-bone" : "text-bone-dim hover:text-bone"
                }`
              }
            >
              {({ isActive }) => (
                <span className="group relative">
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-signal transition-all duration-300 ease-smooth ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton href="/contact" className="!py-2.5 !px-5 text-xs">
            Let's talk
          </MagneticButton>
        </div>

        <button
          className="text-bone md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink-border bg-ink md:hidden"
          >
            <nav className="container-page flex flex-col gap-1 py-6">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `py-3 font-display text-2xl font-medium ${
                      isActive ? "text-signal" : "text-bone"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
