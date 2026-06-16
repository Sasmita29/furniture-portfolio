export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center"
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('/images/hero.jpg')",
                }}
            >
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-3xl">

                    <p className="text-amber-400 font-semibold uppercase tracking-widest mb-4">
                        Premium Furniture Collection
                    </p>

                    <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
                        Crafting Elegant
                        <span className="block text-amber-400">
              Living Spaces
            </span>
                    </h1>

                    <p className="text-gray-200 text-lg md:text-xl mt-6 max-w-2xl">
                        Custom furniture and interior solutions
                        designed to bring luxury, comfort and
                        timeless style into every home.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-10">

                        <a
                            href="#projects"
                            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-medium"
                        >
                            View Projects
                        </a>

                        <a
                            href="https://wa.me/919999999***"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-white text-white px-8 py-4 rounded-lg font-medium"
                        >
                            WhatsApp Us
                        </a>

                    </div>

                </div>
            </div>
        </section>
    );
}