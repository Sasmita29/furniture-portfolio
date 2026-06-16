const testimonials = [
    {
        name: "Rahul Sharma",
        role: "Home Owner",
        review:
            "The team transformed our living room beautifully. The furniture quality and finishing exceeded our expectations.",
    },
    {
        name: "Priya Patel",
        role: "Interior Client",
        review:
            "Professional service from consultation to delivery. Every detail was handled perfectly.",
    },
    {
        name: "Amit Verma",
        role: "Business Owner",
        review:
            "Outstanding office furniture solutions. Modern design, premium quality, and on-time delivery.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">
                    <p className="text-amber-600 font-semibold uppercase tracking-widest">
                        Testimonials
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        What Our Clients Say
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Hear from customers who trusted us to transform
                        their homes and workspaces.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-gray-50 rounded-2xl p-8 shadow-lg"
                        >
                            <div className="text-amber-500 text-2xl mb-4">
                                ★★★★★
                            </div>

                            <p className="text-gray-600 italic mb-6">
                                "{testimonial.review}"
                            </p>

                            <div>
                                <h3 className="font-bold text-lg">
                                    {testimonial.name}
                                </h3>

                                <p className="text-gray-500">
                                    {testimonial.role}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}