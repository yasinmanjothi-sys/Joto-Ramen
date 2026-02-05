'use client';

import { MapPin, Clock } from 'lucide-react';

export default function Locations() {
    return (
        <section className="flex flex-col w-full">

            {/* Westlands Location */}
            <div className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-ink text-paper overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 pattern-seigaiha opacity-10 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                    {/* Content */}
                    <div className="space-y-8 order-2 md:order-1">
                        <div>
                            <div className="uppercase tracking-widest text-lantern font-bold text-sm mb-2">The Pulse</div>
                            <h3 className="text-5xl md:text-6xl font-bold uppercase mb-4">Westlands</h3>
                            <p className="font-serif italic text-xl opacity-80 max-w-md">
                                At The Alchemist. Neon lights, basslines, and hot broth. Experience the energy of Nairobi's nightlife scene paired with authentic ramen.
                            </p>
                        </div>

                        <div className="space-y-4 pt-6 border-t border-paper/20">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-lantern/10 rounded-full text-lantern">
                                    <MapPin size={24} />
                                </div>
                                <span className="text-lg">Westlands Rd, Nairobi (Inside The Alchemist)</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-lantern/10 rounded-full text-lantern">
                                    <Clock size={24} />
                                </div>
                                <span className="text-lg">Tue-Sun: 4PM - Late</span>
                            </div>
                        </div>

                        <button className="border-2 border-lantern text-lantern px-8 py-3 font-bold uppercase tracking-widest hover:bg-lantern hover:text-paper transition-colors duration-300">
                            Get Directions
                        </button>
                    </div>

                    {/* Map */}
                    <div className="relative h-[400px] w-full rounded-lg overflow-hidden border-2 border-paper/20 shadow-2xl order-1 md:order-2 group">
                        <a
                            href="https://www.google.com/maps/place/Joto+Ramen/@-1.2626794,36.8013559,17z/data=!3m1!4b1!4m6!3m5!1s0x182f170024820f3b:0x66a14032a06bb4c9!8m2!3d-1.2626794!4d36.8039308!16s%2Fg%2F11l_5tbg7t?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full h-full cursor-pointer"
                        >
                            <img
                                src="/westlands-map.jpg"
                                alt="Map of Westlands Location"
                                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                            />
                        </a>
                    </div>
                </div>
            </div>

            {/* Lavington Location */}
            <div className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-paper text-ink overflow-hidden border-t border-ink/10">
                {/* Background Pattern */}
                <div className="absolute inset-0 pattern-asanoha opacity-5 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                    {/* Map (Alternating layout: Map on Left for desktop) */}
                    <div className="relative h-[400px] w-full rounded-lg overflow-hidden border-2 border-ink/10 shadow-2xl order-1 group">
                        <a
                            href="https://www.google.com/maps/place/Joto+Ramen+-+Lavington/@-1.2798241,36.7674402,17z/data=!3m1!4b1!4m6!3m5!1s0x182f195157f96887:0xc43c3ba6bf7ab4a5!8m2!3d-1.2798295!4d36.7700205!16s%2Fg%2F11yss_kgjr?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full h-full cursor-pointer"
                        >
                            <img
                                src="/lavington-map.jpg"
                                alt="Map of Lavington Location"
                                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                            />
                        </a>
                    </div>

                    {/* Content */}
                    <div className="space-y-8 order-2">
                        <div>
                            <div className="uppercase tracking-widest text-gold font-bold text-sm mb-2">The Garden</div>
                            <h3 className="text-5xl md:text-6xl font-bold uppercase mb-4">Lavington</h3>
                            <p className="font-serif italic text-xl opacity-80 max-w-md">
                                Open courtyard style dining. A place for nature, tranquility, and family style gatherings. Escape the city noise.
                            </p>
                        </div>

                        <div className="space-y-4 pt-6 border-t border-ink/20">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-gold/10 rounded-full text-gold">
                                    <MapPin size={24} />
                                </div>
                                <span className="text-lg">James Gichuru Rd, Lavington</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-gold/10 rounded-full text-gold">
                                    <Clock size={24} />
                                </div>
                                <span className="text-lg">Tue-Sun: 12PM - 10PM</span>
                            </div>
                        </div>

                        <button className="border-2 border-gold text-gold px-8 py-3 font-bold uppercase tracking-widest hover:bg-gold hover:text-paper transition-colors duration-300">
                            Get Directions
                        </button>
                    </div>
                </div>
            </div>

        </section>
    );
}
