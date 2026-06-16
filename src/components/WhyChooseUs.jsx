const features = [
    {
        title: "Premium Quality",
        description:
            "We use high-quality materials and expert craftsmanship in every project.",
        icon: "⭐",
    },
    {
        title: "Custom Designs",
        description:
            "Furniture and interiors tailored specifically to your requirements.",
        icon: "🎨",
    },
    {
        title: "On-Time Delivery",
        description:
            "Projects completed efficiently without compromising quality.",
        icon: "🚚",
    },
    {
        title: "Expert Team",
        description:
            "Experienced designers and craftsmen dedicated to excellence.",
        icon: "👨‍💼",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">
                    <p className="text-amber-600 font-semibold uppercase tracking-widest">
                        Why Choose Us
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Excellence In Every Detail
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        We combine creativity, quality, and functionality
                        to deliver furniture and interior solutions that
                        exceed expectations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300"
                        >
                            <div className="text-5xl mb-5">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}