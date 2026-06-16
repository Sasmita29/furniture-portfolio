const projects = [
    {
        title: "Modern Living Room",
        category: "Residential",
        image: "/images/project1.jpg",
    },
    {
        title: "Luxury Bedroom",
        category: "Interior Design",
        image: "/images/project2.jpg",
    },
    {
        title: "Modular Kitchen",
        category: "Kitchen Design",
        image: "/images/project3.jpg",
    },
    {
        title: "Corporate Office",
        category: "Office Interior",
        image: "/images/project4.jpg",
    },
    {
        title: "Premium Villa",
        category: "Luxury Project",
        image: "/images/project5.jpg",
    },
    {
        title: "Dining Area Design",
        category: "Furniture Design",
        image: "/images/project6.jpg",
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="py-20 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">
                    <p className="text-amber-600 font-semibold uppercase tracking-widest">
                        Portfolio
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Recent Projects
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Explore some of our latest furniture and interior
                        design projects crafted with precision and creativity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group overflow-hidden rounded-2xl shadow-lg"
                        >
                            <div className="overflow-hidden">

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                                />

                            </div>

                            <div className="bg-white p-6">

                <span className="text-amber-600 text-sm font-medium">
                  {project.category}
                </span>

                                <h3 className="text-2xl font-bold mt-2">
                                    {project.title}
                                </h3>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}