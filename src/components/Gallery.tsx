'use client';

import { motion } from 'framer-motion';

const defaultImages = [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop", // Ramen Bowl
    "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop", // Restaurant Interior
    "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=800&auto=format&fit=crop", // Chef
    "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800&auto=format&fit=crop", // Noodles
    "https://images.unsplash.com/photo-1568241553141-86a07096c69f?q=80&w=800&auto=format&fit=crop", // Lanterns
    "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop", // Japanese Street
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=800&auto=format&fit=crop", // Ramen Egg
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop", // Chopsticks
];

interface GalleryProps {
    images?: string[];
    backgroundPattern?: string;
}

export default function Gallery({ images = defaultImages, backgroundPattern = '/artwork.svg' }: GalleryProps) {
    // Duplicate images enough times to ensure they cover widespread screens (e.g., 4k)
    // We create a "track" that is guaranteed to be seamless.
    // 4 copies to ensure no gaps even on ultrawide monitors.
    const loopSet = [...images, ...images, ...images, ...images];

    return (
        <section className="relative w-full py-12 bg-paper overflow-hidden border-y border-ink/10">
            {/* Custom Artwork Background */}
            <div
                className="absolute inset-0 opacity-100 pointer-events-none"
                style={{
                    backgroundImage: `url('${backgroundPattern}')`,
                    backgroundRepeat: 'repeat',
                    backgroundSize: '800px'
                }}
            />

            <div className="flex select-none">
                <motion.div
                    className="flex flex-shrink-0 gap-4 pr-4"
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 60 // Slower, smoother scroll
                    }}
                    style={{ willChange: 'transform' }} // Performance optimization
                >
                    {loopSet.map((src, index) => (
                        <div
                            key={`t1-${index}`}
                            className="relative w-[300px] h-[200px] md:w-[400px] md:h-[300px] flex-shrink-0 overflow-hidden transition-all duration-500 rounded-sm"
                        >
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                            />
                            {/* Overlay for paper texture feel */}
                            <div className="absolute inset-0 bg-[#FDFBF7] opacity-10 mix-blend-multiply pointer-events-none"></div>
                        </div>
                    ))}
                </motion.div>

                <motion.div
                    className="flex flex-shrink-0 gap-4 pr-4"
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 60
                    }}
                    style={{ willChange: 'transform' }}
                >
                    {loopSet.map((src, index) => (
                        <div
                            key={`t2-${index}`}
                            className="relative w-[300px] h-[200px] md:w-[400px] md:h-[300px] flex-shrink-0 overflow-hidden transition-all duration-500 rounded-sm"
                        >
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-[#FDFBF7] opacity-10 mix-blend-multiply pointer-events-none"></div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
