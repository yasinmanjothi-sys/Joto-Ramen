'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function Navbar() {
    const { scrollY } = useScroll();

    // Background opacity: 0 at top, 1 after scrolling 500px (approx height of hero / 2)
    const backgroundOpacity = useTransform(scrollY, [0, 800], [0, 1]);

    // Logo padding top: starts at 50vh (center), moves to 1rem (header)
    // We use a safe approximation. 
    // Since we want it to be initially centered in the Hero (100dvh), 
    // we can use a calc or just approximate for now. 
    // 50vh is roughly the center. 80px/2 = 40px center of header.
    // Let's rely on transforms.

    // Logo Scale: 1.5 at top, 0.2 at scroll distance
    // Logo Scale: 1.0 at top, 0.18 at scroll distance (fits 240px * 0.18 = ~43pxw => ~65pxh).
    // Navbar is 80px. perfect.
    const logoScale = useTransform(scrollY, [0, 800], [1, 0.18]);

    // Logo Y Position (Vertical translation)
    // Position fixed at top-0 left-0 w-full z-[60] flex justify-center pointer-events-none

    // Top position: Interpolate between 50vh and 40px manually
    const scrollProgress = useTransform(scrollY, [0, 800], [0, 1]);
    const logoTop = useTransform(scrollProgress, (t) => `calc(50vh * ${1 - t} + 40px * ${t})`);
    // Keep translateY at -50% to maintain vertical centering relative to the 'top' point
    const logoTranslateY = useTransform(scrollY, [0, 800], ["-50%", "-50%"]);

    return (
        <>
            {/* Fixed Navbar Container */}
            <div className="fixed top-0 left-0 w-full z-50 h-[80px] pointer-events-none">
                {/* Background Layer (Fades in) */}
                <motion.div
                    className="absolute inset-0 bg-ink"
                    style={{ opacity: backgroundOpacity }}
                />
            </div>

            {/* Logo Container - Independent Fixed Layer to allow free movement */}
            <motion.div
                className="fixed left-0 w-full z-[60] flex justify-center pointer-events-none"
                style={{ top: logoTop, translateY: logoTranslateY, scale: logoScale }}
            >
                <img
                    src="/LOGO 1.svg"
                    alt="Joto Ramen"
                    className="w-full max-w-[240px] h-auto brightness-0 invert"
                />
            </motion.div>
        </>
    );
}
