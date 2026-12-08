"use client";

import Image from "next/image";
import { useState } from "react";

export default function Donation() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const amounts = [101, 251, 501, 1001, 2100];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!file) {
      setError("Please select your payment screenshot before submitting.");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const donationAmount = String(formData.get("amount") ?? "").trim();
    const address = String(formData.get("address") ?? "").trim();

    if (!name || !email || !phone || !donationAmount) {
      setError("Please fill in all required fields.");
      return;
    }

    const text = [
      "Namaste Aarya Foundation, I have made a Gauseva donation:",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Amount: ₹${donationAmount}`,
      `Address: ${address || "Not provided"}`,
      `Payment Screenshot: ${file.name} (attaching image in chat)`,
    ].join("\n");

    const url = `https://wa.me/919607669896?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");

    form.reset();
    setAmount("");
    setFile(null);
    setFileName(null);
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Support Gauseva</h1>

          <p className="mt-4 text-gray-700 max-w-3xl mx-auto">
            Your contribution provides food, shelter, medical care and love to
            rescued cows. As a token of gratitude, every donor receives a small
            gift from Aarya Foundation.
          </p>
        </div>

        {/* QUICK DONATION AMOUNTS */}
        <div className="mt-10 bg-white p-8 rounded-lg shadow text-center">
          <h2 className="text-2xl font-bold mb-6">
            Choose a Quick Donation Amount
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {amounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setAmount(String(amt))}
                className={`border border-green-900 px-6 py-2 rounded-lg transition ${
                  amount === String(amt)
                    ? "bg-green-900 text-white"
                    : "text-green-900 hover:bg-green-900 hover:text-white"
                }`}
              >
                ₹{amt}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Or donate any amount of your choice using the details below
          </p>
        </div>

        {/* 🐄 GAU GULLAK SECTION */}
        <div className="mt-12 bg-white p-8 rounded-lg shadow">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* LEFT — IMAGE */}
            <div className="w-full">
              <Image
                src="/Gaugullak.jpeg" // your image
                alt="Gau Gullak"
                width={500}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>

            {/* RIGHT — CONTENT */}
            <div>
              <h2 className="text-3xl font-bold text-green-900 mb-4">
                Gau Gullak – Chhoti Bachat, Badi Seva
              </h2>

              <p className="text-gray-700 leading-relaxed">
                गौ गुल्लक एक सरल और प्यारा प्रयास है जिससे हम हर घर में सेवा की
                परंपरा शुरू करना चाहते हैं। हम आपके घर एक फिजिकल गुल्लक देंगे
                जिसमें बच्चे अपनी इच्छा से छोटी छोटी बचत कर सकते हैं — जैसे
                पॉकेट मनी का हिस्सा, त्योहार के पैसे या किसी खुशी के मौके पर।
              </p>

              <p className="text-gray-700 leading-relaxed mt-3">
                जब गुल्लक भर जाए, आप परिवार के साथ मिलकर उसमें जमा राशि को गिनकर
                ऑनलाइन आर्या फाउंडेशन को ट्रांसफर कर सकते हैं। हर छोटा सिक्का
                हमारी गौशाला के लिए भोजन, दवा और सुरक्षा का सहारा बनता है।
              </p>

              <div className="mt-4 bg-green-50 border border-green-200 p-4 rounded">
                <p className="text-green-900 font-semibold">
                  यह सिर्फ दान नहीं है — यह एक संस्कार है जो अगली पीढ़ी को दिया
                  जा रहा है।
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <a
              href="https://wa.me/919607669896?text=Namaste%20I%20would%20like%20to%20request%20a%20Gau%20Gullak.%20Please%20share%20the%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-900 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition font-semibold"
            >
              Request Gau Gullak for Your Child
            </a>
          </div>
        </div>

        {/* PAYMENT DETAILS */}
        {/* PAYMENT DETAILS */}
        <div className="mt-10 bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Payment Options
          </h2>

          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* BANK TRANSFER */}
            <div className="border p-6 rounded-lg flex flex-col h-full">
              <h3 className="font-semibold text-lg mb-4 text-center">
                Bank Transfer
              </h3>

              <div className="space-y-2 text-gray-700 flex-1">
                <p>
                  <b>Account Name:</b> AARYA FOUNDATION KOLHAPUR
                </p>
                <p>
                  <b>Account Number:</b> 321401010042081
                </p>
                <p>
                  <b>IFSC Code:</b> UBIN0532142
                </p>
                <p>
                  <b>Bank:</b> Union Bank
                </p>
                <p>
                  <b>Branch:</b> Kolhapur Laxmipuri Branch
                </p>
              </div>
            </div>

            {/* UPI QR SCANNER */}
            <div className="border p-6 rounded-lg flex flex-col items-center text-center h-full">
              <h3 className="font-semibold text-lg mb-4">UPI / QR Scanner</h3>

              <div className="flex-1 flex items-center justify-center">
                <Image
                  src="/upi.jpeg"
                  alt="UPI QR Code"
                  width={220}
                  height={220}
                  className="rounded-lg border"
                />
              </div>

              <p className="mt-4 text-sm text-gray-700">
                इस QR कोड को उसी डिवाइस से स्कैन करें जिससे आप दान करना चाहते
                हैं।
              </p>
            </div>
          </div>

          {/* HELP LINK */}
          <div className="mt-6 text-center">
            <a
              href="https://wa.me/919607669896?text=Namaste%20I%20need%20assistance%20with%20making%20a%20donation.%20Please%20help."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-green-900 font-semibold hover:underline"
            >
              Need help donating? Chat with us on WhatsApp
            </a>
          </div>
        </div>

        {/* DONATION FORM */}
        <div className="mt-10 bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Share Donation Details</h2>

          <p className="text-gray-700 mb-6">
            After donating, kindly submit your details and payment proof so we
            can send you a token of love.
          </p>

          {submitted ? (
            <div className="text-center p-6 bg-green-50 border border-green-200 rounded space-y-3">
              <h3 className="text-xl font-bold text-green-900">
                Thank You for Your Support!
              </h3>

              <p className="text-gray-700">
                Your donation details are ready on WhatsApp—please attach your
                payment screenshot in the chat so our team can confirm it.
              </p>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-900 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-800 transition"
                >
                  Open WhatsApp & Attach Screenshot
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="name"
                  placeholder="Full Name"
                  className="border p-3 w-full rounded"
                  required
                />

                <input
                  name="email"
                  placeholder="Email Address"
                  className="border p-3 w-full rounded"
                  type="email"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="phone"
                  placeholder="Phone Number"
                  className="border p-3 w-full rounded"
                  required
                />

                <input
                  name="amount"
                  placeholder="Donation Amount"
                  className="border p-3 w-full rounded"
                  type="number"
                  min={1}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              <textarea
                name="address"
                placeholder="Full Address (For sending token of love)"
                className="border p-3 w-full rounded"
                rows={3}
              ></textarea>

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Upload Payment Screenshot
                </label>

                {!file ? (
                  <label className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-green-300 rounded-lg cursor-pointer hover:bg-green-50 transition">
                    <span className="text-green-900 font-semibold">
                      Click to upload screenshot
                    </span>
                    <span className="text-sm text-gray-500 mt-1">
                      PNG, JPG up to ~5MB
                    </span>

                    <input
                      type="file"
                      name="screenshot"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const selectedFile = e.target.files?.[0];
                        if (selectedFile) {
                          setFile(selectedFile);
                          setFileName(selectedFile.name);
                          setError(null);
                        }
                      }}
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between border p-4 rounded-lg bg-green-50">
                    <div className="text-sm text-gray-700 truncate">
                      📎 {fileName}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFile(null);
                        setFileName(null);
                      }}
                      className="text-red-500 hover:underline text-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {error && (
                <p className="text-sm text-red-600 font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="bg-green-900 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition w-full flex justify-center items-center gap-2"
              >
                Share Details on WhatsApp
              </button>
            </form>
          )}
        </div>

        {/* IMPACT SECTION */}
        <div className="mt-12 text-center bg-green-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold">Where Your Donation Goes</h3>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div>
              <h4 className="font-semibold">Food & Fodder</h4>
              <p className="text-gray-700 mt-2">
                Daily meals and nutrition for rescued cows
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Medical Care</h4>
              <p className="text-gray-700 mt-2">
                Treatment and medicines for injured cows
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Shelter</h4>
              <p className="text-gray-700 mt-2">
                Clean and safe living environment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
