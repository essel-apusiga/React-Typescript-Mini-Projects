
import {
  MoonIcon,
  SidebarCloseIcon,
  SunIcon,
  MenuIcon,
  ArrowLeft,
  PanelRight,
  PanelRightClose
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

type SidebarProps = {
  items?: NavItem[];
};

export default function Sidebar({ items = [] }: Readonly<SidebarProps>) {
  const [open, setOpen] = useState<boolean>(
    () => localStorage.getItem("sidebarOpen") === "true"
  );
  const [isDark, setIsDark] = useState<boolean>(
    () => localStorage.getItem("theme") === "dark"
  );
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 1024);
  const [tooltipVisible, setTooltipVisible] = useState<Record<string, boolean>>({});
  const location = useLocation();

  const cleanPath = location.pathname.replace(/\/$/, "/");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    if (isMobile) setOpen(false);
  }, [location.pathname, isMobile]);

  let sidebarWidth: number;
  if (isMobile) {
    sidebarWidth = open ? 240 : 0;
  } else {
    sidebarWidth = open ? 240 : 64;
  }

  const handleToggle = () => {
    setOpen(!open);
    localStorage.setItem("sidebarOpen", String(!open));
    setTooltipVisible({}); // Reset tooltips when toggling
  };

  return (
    <div>
      {/* Mobile Menu Button */}
      {isMobile && !open && (
        <button
          onClick={handleToggle}
          className="fixed top-4 right-4 z-[100] bg-gray-900 p-2 rounded text-white hover:bg-gray-700 shadow-lg transition-colors border border-gray-700"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      )}

      {/* Backdrop Overlay */}
      <AnimatePresence>
        {isMobile && open && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-[90]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={handleToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        layout
        initial={false}
        animate={{
          width: sidebarWidth
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`${isMobile
          ? "fixed top-0 left-0 h-full z-[100] bg-gray-800"
          : "min-h-screen bg-gray-800 border-r border-gray-700"} text-white flex flex-col shadow-lg overflow-hidden`}
      >
        {/* Toggle/Close Header */}
        <div
          className="flex justify-end p-4 border-b border-gray-700 cursor-pointer hover:text-gray-300"
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              handleToggle();
            }
          }}
          tabIndex={0}
        >
          <button
            className="p-1 rounded cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            <SidebarCloseIcon className="w-5 h-5 hidden" />
            <ArrowLeft
              className={`w-5 h-5 hidden ${!open ? "rotate-180" : ""}`}
            />
            {open ? <PanelRight size={24} /> : <PanelRightClose size={24} />}
          </button>
          {isMobile || open ? (
            <motion.span
              layout
              initial={false}
              animate={{
                opacity: open ? 1 : 0,
                width: open ? "auto" : 0,
                marginLeft: open ? 12 : 0
              }}
              transition={{ duration: 0.1 }}
              className="overflow-hidden text-sm font-semibold whitespace-nowrap hidden"
            >
              Dashboard
            </motion.span>
          ) : null}
        </div>

        {/* Nav Items */}
        <div className="mt-4 flex flex-col space-y-2">
          {items.map(({ label, href, icon }, index) => {
            const isActive = cleanPath === href;
            const tooltipId = `tooltip-${index}-${label.replace(/\s/g, "-")}`;

            return (
              <Link
                to={href}
                key={label}
                className={` flex items-center px-4 py-3 transition-colors ${isActive
                  ? "bg-gray-700"
                  : "hover:bg-gray-700"}`}
                aria-describedby={!open && tooltipVisible[label] ? tooltipId : undefined}
              >
                <span
                  className="min-w-[24px] flex justify-center relative"
                  onMouseEnter={() => !isMobile && !open && setTooltipVisible({ ...tooltipVisible, [label]: true })}
                  onMouseLeave={() => setTooltipVisible({ ...tooltipVisible, [label]: false })}
                >
                  {icon}
                  {!isMobile && !open && tooltipVisible[label] && (
                    <span
                      id={tooltipId}
                      className="absolute z-50 top-0 right-20"
                      role="tooltip"
                    >
                      {label}
                    </span>
                  )}
                </span>
                <motion.span
                  layout
                  initial={false}
                  animate={{
                    opacity: open ? 1 : 0,
                    width: open ? "auto" : 0,
                    marginLeft: open ? 12 : 0
                  }}
                  transition={{ duration: 0.1 }}
                  className="overflow-hidden text-sm whitespace-nowrap"
                >
                  {label}
                </motion.span>
              </Link>
            );
          })}
        </div>

        {/* Dark Mode Toggle */}
        <div className="mt-auto p-4 flex justify-end border-t border-gray-700">
          <button
            onClick={() => setIsDark(prev => !prev)}
            className="p-2 rounded-full bg-gray-700 hover:bg-gray-600"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
          </button>
        </div>
      </motion.aside>
    </div>
  );
}
