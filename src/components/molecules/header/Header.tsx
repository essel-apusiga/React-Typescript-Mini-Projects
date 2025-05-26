import { useState } from "react";
import Badge from "../../atoms/badge/Badge";
export default function Header() {
    const [darkMode, setDarkMode] = useState(false);
  return (
    <div className="w-full flex justify-between items-center  h-[64px] p-2 bg-gray-400 rounded-[8px]">
      <div className="logo">
        <img src="images/logo.svg" alt="ss" className="object-center h-10" />
      </div>
      <Badge className="!p-0 !py-2 !px-2 !rounded !border-0 hover:!bg-none" onClick={() => setDarkMode(!darkMode)}> 
        <img src={`images/${darkMode ? "icon-moon.svg" : "icon-sun.svg"}`} alt="" /> </Badge>
    </div>
  );
}
