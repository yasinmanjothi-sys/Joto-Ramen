'use client';

import { motion } from 'framer-motion';

export default function About() {
    return (
        <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-paper text-ink overflow-hidden pattern-kumo">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <span className="text-lantern font-bold tracking-widest uppercase text-sm">The Origin</span>
                    <h2 className="text-4xl md:text-5xl font-bold uppercase leading-tight">
                        A Culinary <span className="text-gold">Handshake</span>.
                    </h2>
                    <div className="font-serif text-lg leading-relaxed opacity-80 space-y-4">
                        <p>
                            Joto Ramen began its journey in 2024 in Nairobi, Kenya. Starting as a pop-up restaurant at Cultiva Farm Kenya, it quickly captured the hearts of food lovers and eventually found a permanent home inside The Alchemist, Nairobi.
                        </p>
                        <p>
                            Our founder, Ryogo Kanda, envisions Joto Ramen as more than just a restaurant—it's a mission. His dream is to embark on a culinary adventure across Africa, embracing vibrant cultures and landscapes while serving authentic Japanese cuisine. By blending traditional flavors with locally sourced ingredients, Ryogo aims to create a unique gastronomic experience that resonates with the heart and soul of Africa.
                        </p>
                        <p>
                            Joto Ramen's motto, "A meal that unites hearts," reflects this vision. As the first ramen specialty restaurant in Kenya, Joto Ramen is setting the stage for a new culinary culture, offering bowls of ramen that embody tradition, innovation, and unity.
                        </p>
                        <p>
                            For Ryogo Kanda, ramen is a celebration—a "culinary handshake" between Japan and Africa. Every bowl served at Joto Ramen is crafted to bring people together, creating moments of joy and connection, one bite at a time.
                        </p>
                        <div className="pt-4 font-bold text-ink opacity-100">
                            Ryogo Kanda <br />
                            <span className="font-sans text-xl">神田凌吾</span>
                        </div>
                    </div>
                </motion.div>

                {/* Image Content (Stamp Style) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-80 h-80 md:w-96 md:h-96 bg-neutral-200 rounded-full border-4 border-ink overflow-hidden shadow-xl transform rotate-3">
                        {/* Placeholder for Ryogo Kanda Portrait */}
                        {/* Video Background */}
                        <video
                            src="/origin section video.MP4"
                            className="absolute inset-0 w-full h-full object-cover scale-125"
                            autoPlay
                            muted
                            loop
                            playsInline
                        />

                        {/* Stamp Effect Overlay */}
                        <div className="absolute inset-0 border-[12px] border-paper rounded-full opacity-20 pointer-events-none mix-blend-overlay"></div>
                    </div>

                    {/* Decorative Kanji/Stamp */}
                    {/* Decorative Stamp */}
                    <img
                        src="/STAMP.svg"
                        alt="Sticker"
                        className="absolute -bottom-14 -right-14 w-56 h-56 transform -rotate-12 select-none pointer-events-none z-20 mix-blend-multiply opacity-90"
                    />
                </motion.div>
            </div>
        </section>
    );
}
