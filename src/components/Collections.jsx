const collections = [
    {
        title: "Luxury Sofas",
        image: "/images/sofa.jpg",
        description: "Premium sofas designed for comfort and elegance."
    },
    {
        title: "Dining Sets",
        image: "/images/dining.jpg",
        description: "Modern dining collections for every family."
    },
    {
        title: "Bedroom Furniture",
        image: "/images/bedroom.jpg",
        description: "Beautiful bedroom furniture crafted to perfection."
    },
    {
        title: "Office Furniture",
        image: "/images/office.jpg",
        description: "Professional furniture solutions for modern workspaces."
    }
];

export default function Collections() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">
                    <p className="text-amber-600 font-semibold uppercase tracking-widest">
                        Collections
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Featured Collections
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Discover our carefully curated furniture collections
                        designed to enhance every corner of your home.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {collections.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
                        >

                            <div className="overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-64 object-cover hover:scale-110 transition duration-500"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600">
                                    {item.description}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}