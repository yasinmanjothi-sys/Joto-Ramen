'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative h-[100dvh] w-full overflow-hidden bg-ink text-paper">
            {/* Video Background */}
            <div className="absolute inset-0 bg-ink">
                <video
                    className="absolute inset-0 w-full h-full object-cover scale-110"
                    src="/HERO video .mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div className="absolute inset-0 bg-black/40 z-10" />
            </div>

            {/* Seigaiha Pattern Overlay */}
            <div className="absolute inset-0 z-20 pointer-events-none pattern-seigaiha opacity-5" />

            {/* Content */}
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4">

            </div>
        </section>
    );
}
