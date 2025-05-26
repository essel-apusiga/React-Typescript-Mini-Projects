import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

type navItem = {
  label: string;
  href: string;
};
type SidebarProps = {
  items?: navItem[];
};
export default function Sidebar({ items = [] }: Readonly<SidebarProps>) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    
   
  }, []);

  return (
    <section>
      {/* Toggle Button */}
      <div className="w-[50px] bg-gray-800 min-h-screen flex items-center justify-center">
        <button
          aria-label="Open Sidebar"
          className="fixed top-4 left-0 z-40 p-2 bg-gray-800 text-white rounded-md transition-colors shadow"
          onClick={() => setOpen(true)}
        >
          <Menu className="w-6 h-6 cursor-pointer" />
        </button>
      </div>

      {/* Overlay */}
      <button
        className={`fixed top-0 left-0 w-screen h-screen bg-gray-900 opacity-50 z-30 ${
          open ? "block" : "hidden"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* AnimatePresence handles exit animation */}
      <AnimatePresence>
        {open &&
          <div>
            {/* Sidebar Panel */}
            <motion.aside
              className="fixed top-0 left-0 h-full w-64 bg-gray-800  text-center z-50 text-white shadow-lg rounded-t-r-xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-3 p-4">
                <div />
                <button
                  aria-label="Close Sidebar"
                  onClick={() => setOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6 cursor-pointer" />
                </button>
              </div>

              {/* Sidebar content */}
              <nav className="text-gray-300 space-y-2 text-start overflow-auto h-full *:scrollbar-none">
                {items.map(item =>
                  <Link
                    key={item.label}
                    to={item.href}
                    className="block py-2 hover:bg-gray-700 transition-colors px-5"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </nav>
            </motion.aside>
          </div>}
      </AnimatePresence>
    </section>
  );
}
