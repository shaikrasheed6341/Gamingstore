import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
    return (
        <div className="min-h-screen text-white">
            <Navbar />

            <main>
                <section className="border-b border-white/10 pb-12 pt-32">
                    <div className="section-shell">
                        <h1 className="brand-title text-4xl font-bold text-white md:text-6xl">Contact Us</h1>
                        <p className="mt-3 max-w-2xl text-base text-slate-300 md:text-lg">
                            Have questions or need assistance? Our support team is here to help you out.
                        </p>

                        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr]">
                            <div className="space-y-6">
                                <div className="premium-panel flex items-start gap-4 rounded-2xl p-6">
                                    <div className="rounded-xl bg-[#67d4ff]/20 p-3">
                                        <Mail className="h-6 w-6 text-[#67d4ff]" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">Email Support</h3>
                                        <p className="mt-1 text-sm text-slate-300">Drop us an email at any time. We usually reply within 24 hours.</p>
                                        <a href="mailto:support@nexus.gaming" className="mt-2 inline-block text-sm font-semibold text-[#67d4ff] hover:underline">
                                            shaikrasheed6341@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="premium-panel flex items-start gap-4 rounded-2xl p-6">
                                    <div className="rounded-xl bg-[#f1c889]/20 p-3">
                                        <Phone className="h-6 w-6 text-[#f1c889]" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">Phone</h3>
                                        <p className="mt-1 text-sm text-slate-300">Call us for immediate assistance during business hours.</p>
                                        <p className="mt-2 text-sm font-semibold text-[#f1c889]">*********</p>
                                    </div>
                                </div>

                                <div className="premium-panel flex items-start gap-4 rounded-2xl p-6">
                                    <div className="rounded-xl bg-[#f888b0]/20 p-3">
                                        <MapPin className="h-6 w-6 text-[#f888b0]" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">Headquarters</h3>
                                        <p className="mt-1 text-sm text-slate-300">NEXUS Gaming Inc.<br />123 Player Street, Cyber City, CA 90210</p>
                                    </div>
                                </div>
                            </div>

                            <div className="premium-panel rounded-3xl p-8">
                                <h3 className="mb-6 text-2xl font-bold text-white">Send a Message</h3>
                                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-slate-300">Name</label>
                                        <input
                                            type="text"
                                            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-sm text-white placeholder:text-slate-500 focus:border-[#67d4ff] focus:outline-none"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-slate-300">Email</label>
                                        <input
                                            type="email"
                                            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-sm text-white placeholder:text-slate-500 focus:border-[#67d4ff] focus:outline-none"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-slate-300">Message</label>
                                        <textarea
                                            rows={5}
                                            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-sm text-white placeholder:text-slate-500 focus:border-[#67d4ff] focus:outline-none resize-none"
                                            placeholder="How can we help you?"
                                        ></textarea>
                                    </div>
                                    <button className="w-full rounded-xl bg-[#f1c889] py-3 text-sm font-extrabold text-slate-950 transition-transform hover:-translate-y-0.5 mt-2">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
