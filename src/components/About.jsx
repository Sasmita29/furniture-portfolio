export default function About() {
    return (
        <section
            id="about"
            className="py-20 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Side */}
                    <div>

                        <p className="text-amber-600 font-semibold uppercase tracking-widest mb-3">
                            About Us
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Creating Beautiful
                            Spaces Since 2015
                        </h2>

                        <p className="text-gray-600 text-lg mb-6">
                            We specialize in premium furniture,
                            custom interiors, and luxury home
                            transformations. Every project is
                            designed with attention to detail,
                            functionality, and timeless elegance.
                        </p>

                        <p className="text-gray-600 text-lg">
                            From modern living rooms to complete
                            home interiors, we help clients create
                            spaces that reflect their lifestyle
                            and personality.
                        </p>

                    </div>

                    {/* Right Side Stats */}
                    <div className="grid grid-cols-2 gap-6">

                        <div className="bg-amber-50 p-8 rounded-2xl text-center">
                            <h3 className="text-4xl font-bold text-amber-700">
                                500+
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Projects Completed
                            </p>
                        </div>

                        <div className="bg-amber-50 p-8 rounded-2xl text-center">
                            <h3 className="text-4xl font-bold text-amber-700">
                                300+
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Happy Clients
                            </p>
                        </div>

                        <div className="bg-amber-50 p-8 rounded-2xl text-center">
                            <h3 className="text-4xl font-bold text-amber-700">
                                10+
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Years Experience
                            </p>
                        </div>

                        <div className="bg-amber-50 p-8 rounded-2xl text-center">
                            <h3 className="text-4xl font-bold text-amber-700">
                                24/7
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Customer Support
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}