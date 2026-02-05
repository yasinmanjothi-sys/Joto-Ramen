'use client';

export default function Community() {
    return (
        <section className="relative py-24 md:py-48 bg-paper flex justify-center items-center overflow-hidden pattern-kumo">
            {/* Background decoration */}
            <div className="absolute inset-0 pattern-kumo opacity-30"></div>

            <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center">

                {/* Main "Sticker" Sign - Center Z-20 */}
                <div className="relative z-20 bg-[#F4F1EA] p-8 md:p-12 shadow-2xl transform rotate-2 max-w-lg mx-4 text-center border border-ink/10">
                    {/* Inner Border (Stamp look) */}
                    <div className="border-4 border-dashed border-lantern p-6 md:p-8">
                        <div className="uppercase tracking-[0.2em] text-lantern font-bold text-sm mb-4">
                            Live at the Organic Farmers Market
                        </div>

                        <h3 className="text-3xl md:text-5xl font-bold uppercase text-ink mb-4 tracking-tight">
                            The Ramen Stand
                        </h3>
                        <div className="w-16 h-1 bg-gold mx-auto mb-6"></div>

                        <p className="font-serif text-xl italic text-ink/80 mb-8 leading-snug">
                            "Limited batches served weekly. Come early before we sell out! Fresh air, fresh noodles, and the buzz of the market."
                        </p>

                        <a
                            href="https://www.google.com/maps/place/Organic+Farmers+Market/@-1.336383,36.7022842,17z/data=!3m1!4b1!4m6!3m5!1s0x182f1be6932c189d:0x5fa2a828263a6f0!8m2!3d-1.3363884!4d36.7048645!16s%2Fg%2F11hzqdxb9y?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-lantern text-paper px-8 py-3 font-bold uppercase tracking-widest hover:bg-ink transition-colors duration-300 shadow-md pointer-events-auto inline-block"
                        >
                            Find Us
                        </a>
                    </div>

                    {/* Tape Effect at top */}
                    <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-48 h-10 bg-[#E6D5AC] opacity-90 shadow-sm rotate-1"></div>
                </div>

                {/* Scattered Photo Stickers - Mobile: Stacked Below, Desktop: Spread Around */}
                <div className="w-full flex flex-col items-center gap-12 mt-16 md:mt-0 md:absolute md:inset-0 md:block z-10 pointer-events-none">

                    {/* Photo 1: Top Left */}
                    <div className="relative w-72 bg-white p-3 shadow-xl transform -rotate-3 md:-rotate-6 md:absolute md:top-0 md:left-[5%]">
                        <div className="relative h-48 bg-gray-200 overflow-hidden mb-4">
                            <img src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=400&auto=format&fit=crop" alt="Market scene" className="w-full h-full object-cover" />
                        </div>
                        {/* Tape */}
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-28 h-8 bg-[#E6D5AC] opacity-90 shadow-sm rotate-2"></div>
                    </div>

                    {/* Photo 2: Bottom Right Area */}
                    <div className="relative w-72 bg-white p-3 shadow-xl transform rotate-2 md:rotate-3 md:absolute md:bottom-[-10%] md:left-[20%]">
                        <div className="relative h-48 bg-gray-200 overflow-hidden mb-4">
                            <img src="https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=400&auto=format&fit=crop" alt="Market food" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-28 h-8 bg-[#E6D5AC] opacity-90 shadow-sm -rotate-2"></div>
                    </div>

                    {/* Photo 3: Top Right */}
                    <div className="relative w-72 bg-white p-3 shadow-xl transform rotate-3 md:rotate-6 md:absolute md:top-0 md:right-[5%]">
                        <div className="relative h-48 bg-gray-200 overflow-hidden mb-4">
                            <img src="https://images.unsplash.com/photo-1519690889869-e705e59f72e1?q=80&w=400&auto=format&fit=crop" alt="Fresh veggies" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-28 h-8 bg-[#E6D5AC] opacity-90 shadow-sm rotate-1"></div>
                    </div>

                    {/* Photo 4: Bottom Left Area */}
                    <div className="relative w-72 bg-white p-3 shadow-xl transform -rotate-2 md:-rotate-3 md:absolute md:bottom-[-10%] md:right-[20%]">
                        <div className="relative h-48 bg-gray-200 overflow-hidden mb-4">
                            <img src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=400&auto=format&fit=crop" alt="Outdoor cooking" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-28 h-8 bg-[#E6D5AC] opacity-90 shadow-sm -rotate-1"></div>
                    </div>

                </div>

            </div>
        </section>
    );
}
