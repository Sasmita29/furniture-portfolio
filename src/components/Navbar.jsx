import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

                {/* Logo */}
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-amber-700">
                        FurniCraft
                    </h1>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-8 font-medium text-gray-700">
                    <li>
                        <a href="#home" className="hover:text-amber-700">
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="#about" className="hover:text-amber-700">
                            About
                        </a>
                    </li>

                    <li>
                        <a href="#services" className="hover:text-amber-700">
                            Services
                        </a>
                    </li>

                    <li>
                        <a href="#projects" className="hover:text-amber-700">
                            Projects
                        </a>
                    </li>

                    <li>
                        <a href="#contact" className="hover:text-amber-700">
                            Contact
                        </a>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-3xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t">
                    <ul className="flex flex-col text-center py-4 gap-4">

                        <li>
                            <a href="#home" className="hover:text-amber-600 transition duration-300">Home</a>
                        </li>

                        <li>
                            <a href="#about" className="hover:text-amber-600 transition duration-300">About</a>
                        </li>

                        <li>
                            <a href="#services" className="hover:text-amber-600 transition duration-300">Services</a>
                        </li>

                        <li>
                            <a href="#projects" className="hover:text-amber-600 transition duration-300">Projects</a>
                        </li>

                        <li>
                            <a href="#contact" className="hover:text-amber-600 transition duration-300">Contact</a>
                        </li>

                    </ul>
                </div>
            )}
        </nav>
    );
}