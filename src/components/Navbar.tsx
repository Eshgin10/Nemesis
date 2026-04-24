import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onAuthClick: (mode: "login" | "signup") => void;
}

const NAV_LINKS = [
  { href: "#threat", label: "Threat" },
  { href: "#solution", label: "Solution" },
  { href: "#implementations", label: "API" },
  { href: "#audience", label: "Audience" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export const Navbar = ({ onAuthClick }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 font-serif md:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <span
            className={`font-serif text-xl font-semibold tracking-tight transition-colors md:text-2xl ${
              scrolled || menuOpen ? "text-black" : "text-white"
            }`}
          >
            Nemesis
          </span>
        </motion.div>

        <div
          className={`hidden gap-6 font-serif text-sm font-semibold tracking-tight transition-colors md:flex ${
            scrolled ? "text-black/80" : "text-white/90"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="cursor-pointer transition-opacity hover:opacity-80"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => onAuthClick("login")}
            className="hidden cursor-pointer rounded-md border border-white/30 bg-black px-4 py-1.5 font-serif text-xs font-semibold tracking-tight text-white shadow-sm transition hover:bg-black/85 sm:inline-block md:px-5 md:py-2 md:text-sm"
          >
            Login
          </button>
          <button
            onClick={() => onAuthClick("signup")}
            className="hidden cursor-pointer rounded-md border border-white/30 bg-white px-4 py-1.5 font-serif text-xs font-semibold tracking-tight text-black shadow-sm transition hover:bg-white/90 sm:inline-block md:px-5 md:py-2 md:text-sm"
          >
            Sign Up
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={`cursor-pointer rounded-md p-2 transition md:hidden ${
              scrolled || menuOpen ? "text-black hover:bg-black/5" : "text-white hover:bg-white/10"
            }`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-black/10 bg-white md:hidden"
          >
            <div className="flex max-h-[calc(100vh-3.5rem)] flex-col gap-1 overflow-y-auto px-4 py-4 font-serif text-sm font-semibold tracking-tight text-black/80">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer rounded-md px-3 py-2.5 transition hover:bg-black/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex gap-2 border-t border-black/10 pt-4 sm:hidden">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onAuthClick("login");
                  }}
                  className="flex-1 cursor-pointer rounded-md border border-black/20 bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-black/85"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onAuthClick("signup");
                  }}
                  className="flex-1 cursor-pointer rounded-md border border-black/20 bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-black/5"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
