import { useState } from 'react';
import {ChevronUp } from 'lucide-react';

type CollapsibleMenuItemProps = {
  title: string;
  children: React.ReactNode;
};

export default function CollapsibleMenuItem({ title, children }: Readonly<CollapsibleMenuItemProps>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full" onMouseEnter={() => setIsOpen(true)} onAuxClick={() => setIsOpen(false)} onMouseLeave={() => setIsOpen(false)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="collapsible-content"
        id="collapsible-content"

        className="flex items-center justify-between w-full px-4 py-2 text-left text-sm font-medium"
      >
        {title}
        { <ChevronUp size={18}  className={`transform transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-180' : ''}`}/>}
      </button>

      {isOpen && (
        <div className="mt-2 pl-6 space-y-1 text-sm text-gray-700">
          {children}
        </div>
      )}
    </div>
  );
}
