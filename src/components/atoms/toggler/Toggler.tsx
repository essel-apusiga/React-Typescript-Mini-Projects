import React, { useEffect, useState } from "react";

type ModeProps = {
  handleEnable?: (state: boolean) => void;
  enabled?: boolean; // Controlled
  className?: string;
};

export default function ModeToggler({
  handleEnable,
  enabled,
  className = "",
}: Readonly<ModeProps>) {
  const isControlled = typeof enabled === "boolean";
  const [internalChecked, setInternalChecked] = useState(false);

  const checked = isControlled ? enabled : internalChecked;

  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = e.target.checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    handleEnable?.(newChecked);
  };
  
  useEffect(() => {
    if (isControlled) {
      setInternalChecked(enabled);
    }
  }, [enabled, isControlled]);

  return (
    <label className={`relative inline-block w-[45px] h-[24px] cursor-pointer ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleToggle}
        className="sr-only peer"
        role="switch"
        aria-checked={checked}
        aria-label="Enable or disable extension"
      />
      <span
        className="absolute top-0 left-0 right-0 bottom-0 bg-gray-400 peer-checked:bg-red-700 rounded-full transition duration-300"
        aria-hidden="true"
      />
      <span
        className="absolute w-[20px] h-[20px] bg-white top-[2px] left-[2px] rounded-full transition-transform duration-300 peer-checked:translate-x-[21px]"
        aria-hidden="true"
      />
    </label>
  );
}
