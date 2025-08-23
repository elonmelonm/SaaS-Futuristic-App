import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/NavbarBrand.png';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="flex h-[72px] p-4 bg-[#0B0121] text-white justify-center">
            <div className="flex w-full max-w-[1200px] h-full justify-between items-center">
                <div className="w-36">
                    <img src={Logo} alt="Logo" className="" />
                </div>
                {/* Desktop menu */}
                <nav className="hidden md:flex w-auto justify-between items-center gap-6">
                    <Link to="/" className="py-2 px-3 hover:text-[#ECECEC]">Features</Link>
                    <Link to="/" className="py-2 px-3 hover:text-[#ECECEC]">Pricing</Link>
                    <Link to="/" className="py-2 px-3 hover:text-[#ECECEC]">About us</Link>
                    <button className="h-10 py-2 px-5 border rounded-full text-[#0B081C] bg-[#ECECEC]">Download the app</button>
                    <button className="h-10 py-2 px-5 border rounded-full text-[#ECECEC] bg-transparent">Talk to an expert</button>
                </nav>
                {/* Mobile hamburger */}
                <button
                    className="md:hidden flex rounded-md bg-[#20035E] items-center"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                >
                    {menuOpen ? (
                        // Croix (close icon)
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        // Hamburger icon
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>
            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden fixed top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-[#0B0121] z-50 flex flex-col items-center gap-4 py-4 border-t border-[#ECECEC]">
                    <Link to="/" className="py-2 px-3 w-full hover:text-[#ECECEC]" onClick={() => setMenuOpen(false)}>Features</Link>
                    <Link to="/" className="py-2 px-3 w-full hover:text-[#ECECEC]" onClick={() => setMenuOpen(false)}>Pricing</Link>
                    <Link to="/" className="py-2 px-3 w-full hover:text-[#ECECEC]" onClick={() => setMenuOpen(false)}>About us</Link>
                    <button
                        className="h-10 py-2 px-5 border rounded-full text-[#ECECEC] bg-transparent absolute left-1/2 -translate-x-1/2"
                        style={{ bottom: '30px' }}
                    >
                        Talk to an expert
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;