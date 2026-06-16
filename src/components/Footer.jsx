export default function Footer() {
    return (
        <footer className="bg-black text-white py-12">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid md:grid-cols-3 gap-8">

                    <div>
                        <h3 className="text-2xl font-bold text-amber-500">
                            FurniCraft
                        </h3>

                        <p className="text-gray-400 mt-4">
                            Premium furniture and interior
                            solutions for modern living.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">
                            Quick Links
                        </h4>

                        <ul className="space-y-3">

                            <li>
                                <a
                                    href="#home"
                                    className="text-gray-400 hover:text-amber-500 transition"
                                >
                                    Home
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#about"
                                    className="text-gray-400 hover:text-amber-500 transition"
                                >
                                    About
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#collections"
                                    className="text-gray-400 hover:text-amber-500 transition"
                                >
                                    Collections
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#projects"
                                    className="text-gray-400 hover:text-amber-500 transition"
                                >
                                    Projects
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#contact"
                                    className="text-gray-400 hover:text-amber-500 transition"
                                >
                                    Contact
                                </a>
                            </li>

                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">
                            Contact
                        </h4>

                        <p className="text-gray-400">
                            +91 98765 43210
                        </p>

                        <p className="text-gray-400">
                            info@furnicraft.com
                        </p>
                    </div>

                </div>

                <hr className="border-gray-800 my-8" />

                <p className="text-center text-gray-500">
                    © 2026 FurniCraft. All Rights Reserved.
                </p>

            </div>
        </footer>
    );
}