import React, { useState } from 'react';
import { useLockBodyScroll } from './useLockBodyScroll';

export default function MobileMenu(): React.JSX.Element {
  // Explicitly typing the state as a boolean
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Locks the background HTML body scroll when menu is active
  useLockBodyScroll(isOpen);

  // Helper function to close the menu when a link is clicked
  const handleLinkClick = (): void => {
    setIsOpen(false);
  };

  return (
    <div className="relative p-4">
      {/* Menu Toggle Button */}
      <button 
        onClick={() => setIsOpen((prev) => !prev)}
        className="z-50 relative px-4 py-2 bg-blue-600 text-white font-medium rounded-md shadow hover:bg-blue-700 transition"
      >
        {isOpen ? 'Close Menu' : 'Open Menu'}
      </button>

      {/* Fullscreen Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center touch-none">
          {/* Scrollable container inside the menu if items overflow the screen */}
          <nav className="w-full max-h-full overflow-y-auto flex flex-col items-center gap-6 p-8">
            <a href="#home" onClick={handleLinkClick} className="text-2xl font-semibold text-gray-800 hover:text-blue-600 transition">
              Home
            </a>
            <a href="#about" onClick={handleLinkClick} className="text-2xl font-semibold text-gray-800 hover:text-blue-600 transition">
              About
            </a>
            <a href="#services" onClick={handleLinkClick} className="text-2xl font-semibold text-gray-800 hover:text-blue-600 transition">
              Services
            </a>
            <a href="#contact" onClick={handleLinkClick} className="text-2xl font-semibold text-gray-800 hover:text-blue-600 transition">
              Contact
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
