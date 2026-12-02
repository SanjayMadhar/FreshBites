import { useState } from "react";
import Footer from "./footer";
import Image from "./image";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { alert("Please fill all required fields"); return; }
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div>
      <Image title="Contact Us" />
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Info */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Get In <span className="text-red-500">Touch</span></h2>
            <p className="text-gray-600 mb-8">Have a question or feedback? We'd love to hear from you. Send us a message!</p>

            <div className="space-y-6">
              {[
                { icon: "ri-map-pin-line", title: "Location", text: "Sola, Ahmedabad, Gujarat" },
                { icon: "ri-phone-line", title: "Phone", text: "+91 8511755852" },
                { icon: "ri-mail-line", title: "Email", text: "support@freshbites.com" },
                { icon: "ri-time-line", title: "Hours", text: "Mon-Fri: 10am–11pm | Sat-Sun: All Day" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className={`${item.icon} text-red-500 text-xl`}></i>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{item.title}</p>
                    <p className="text-gray-600 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-checkbox-circle-fill text-green-500 text-3xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-6 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Send a Message</h3>
                {[
                  { name: "name", label: "Full Name *", type: "text" },
                  { name: "email", label: "Email *", type: "email" },
                  { name: "subject", label: "Subject", type: "text" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm text-gray-600 mb-1">{f.label}</label>
                    <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300 text-sm" />
                  </div>
                ))}
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Message *</label>
                  <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300 text-sm resize-none" />
                </div>
                <button type="submit" className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
