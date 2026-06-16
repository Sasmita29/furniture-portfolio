import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleWhatsApp = () => {
        const text = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Project Details:
${formData.message}
    `;

        const whatsappUrl = `https://wa.me/919876543***?text=${encodeURIComponent(
            text
        )}`;

        window.open(whatsappUrl, "_blank");
    };

    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-12">
                    <p className="text-amber-600 font-semibold uppercase tracking-widest">
                        Contact Us
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Let's Build Your Dream Space
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Tell us about your project and we'll get back to you.
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-10">

                    <a
                        href="tel:+91"
                        className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                    >
                        <h3 className="font-bold text-lg mb-2">
                            📞 Call Us
                        </h3>

                        <p className="text-gray-600">
                            +91 98765 4***
                        </p>

                        <p className="text-sm text-amber-600 mt-3">
                            Tap to call instantly
                        </p>
                    </a>

                    <a
                        href="mailto:info@furnicraft.com?subject=Furniture Inquiry"
                        className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                    >
                        <h3 className="font-bold text-lg mb-2">
                            ✉️ Email Us
                        </h3>

                        <p className="text-gray-600">
                            info@furnicraft.com
                        </p>

                        <p className="text-sm text-amber-600 mt-3">
                            Send an email
                        </p>
                    </a>

                    <a
                        href="https://maps.google.com/?q=Bhubaneswar,Odisha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                    >
                        <h3 className="font-bold text-lg mb-2">
                            📍 Visit Us
                        </h3>

                        <p className="text-gray-600">
                            Bhubaneswar, Odisha
                        </p>

                        <p className="text-sm text-amber-600 mt-3">
                            Open Google Maps
                        </p>
                    </a>

                </div>

                {/* Inquiry Form */}
                <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">

                    <h3 className="text-2xl font-bold mb-6">
                        Request a Free Consultation
                    </h3>

                    <div className="grid md:grid-cols-2 gap-5 mb-5">

                        <input
                            type="text"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target.value,
                                })
                            }
                            className="border border-gray-300 rounded-xl p-4"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    email: e.target.value,
                                })
                            }
                            className="border border-gray-300 rounded-xl p-4"
                        />

                    </div>

                    <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                phone: e.target.value,
                            })
                        }
                        className="w-full border border-gray-300 rounded-xl p-4 mb-5"
                    />

                    <textarea
                        rows="5"
                        placeholder="Describe your furniture or interior project..."
                        value={formData.message}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                message: e.target.value,
                            })
                        }
                        className="w-full border border-gray-300 rounded-xl p-4 mb-6"
                    />

                    <div className="flex flex-col md:flex-row gap-4">

                        <button
                            onClick={handleWhatsApp}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold"
                        >
                            Send Inquiry via WhatsApp
                        </button>

                        <a
                            href="tel:+919876543***"
                            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-semibold text-center"
                        >
                            Call Now
                        </a>

                    </div>

                </div>

            </div>
        </section>
    );
}