"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !phone || !message) {
      setError("Please fill in all fields.");
      return;
    }

    const text = [
      "Namaste Aarya Foundation,",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Message: ${message}`,
    ].join("\n");

    const url = `https://wa.me/919607669896?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    form.reset();
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Contact Aarya Foundation
          </h1>

          <p className="mt-4 text-gray-700 max-w-3xl mx-auto">
            Have questions about Gauseva, donations, volunteering or our
            initiatives? Reach out to us anytime – we are here to help.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          {/* CONTACT DETAILS */}
          <div className="bg-white p-8 rounded-lg shadow space-y-6">
            <h2 className="text-2xl font-bold">Get in Touch</h2>

            <div>
              <h3 className="font-semibold">Address</h3>
              <p className="text-gray-700">
                Aarya Foundation, Shirwal, Near Mirje, Maharashtra 412801
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-700">+91 9607669896</p>
            </div>

            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-700">aaryagaushala@gmail.com</p>
            </div>

            <div>
              <h3 className="font-semibold">Connect Instantly</h3>

              <a
                href="https://wa.me/919607669896"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-3 bg-green-500 text-white px-5 py-3 rounded-lg font-semibold shadow-md hover:bg-green-600 hover:scale-105 transition transform animate-pulse"
              >
                <MessageCircle className="w-5 h-5" />
                Chat with us on WhatsApp
              </a>
            </div>

            <div>
              <h3 className="font-semibold">Visiting Hours</h3>
              <p className="text-gray-700">
                Monday – Sunday: 9:00 AM – 7:00 PM
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Send Us a Message</h2>

            {submitted ? (
              <div className="p-6 bg-green-50 border border-green-200 rounded text-center space-y-3">
                <h3 className="text-xl font-bold text-green-900">Thank You!</h3>

                <p className="text-gray-700">
                  Your message has been prepared for our team on WhatsApp.
                </p>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-900 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-800 transition"
                  >
                    Open WhatsApp Message
                  </a>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  name="name"
                  placeholder="Full Name"
                  className="border p-3 w-full rounded"
                  required
                />

                <input
                  name="email"
                  placeholder="Email Address"
                  type="email"
                  className="border p-3 w-full rounded"
                  required
                />

                <input
                  name="phone"
                  placeholder="Phone Number"
                  className="border p-3 w-full rounded"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  className="border p-3 w-full rounded"
                  rows={4}
                  required
                ></textarea>

                {error && (
                  <p className="text-sm text-red-600 font-medium" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-green-900 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition w-full flex justify-center items-center gap-2"
                >
                  Send Query via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>

        {/* MAP SECTION */}
        <div className="mt-12 bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Visit Us</h2>

          <div className="w-full h-[350px]">
            <iframe
              title="Aarya Foundation Location Map"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3791.8101664276724!2d73.9254341751822!3d18.12655558289223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDA3JzM1LjYiTiA3M8KwNTUnNDAuOCJF!5e0!3m2!1sen!2sin!4v1773824525432!5m2!1sen!2sin"
              className="w-full h-full rounded"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* CALL TO ACTION */}
        <div className="mt-12 text-center bg-green-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold">Join Hands for Gauseva</h3>

          <p className="mt-3 text-gray-700">
            Whether you wish to donate, volunteer or simply visit our gaushala,
            we welcome you with open hearts.
          </p>
        </div>
      </div>
    </section>
  );
}
