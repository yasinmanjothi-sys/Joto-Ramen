'use client';

import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-ink text-paper py-20 relative overflow-hidden pattern-asanoha">
            {/* Watermark Signature - Ryogo Kanda */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none overflow-hidden">
                <span className="text-[25vw] font-bold whitespace-nowrap leading-none transform -rotate-12 blur-sm">神田凌吾</span>
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">

                {/* Top Logo */}
                <div className="mb-12">
                    <img src="/LOGO%201.svg" alt="Joto Ramen" className="w-32 md:w-40 h-auto" />
                </div>

                {/* Socials */}
                <div className="flex space-x-8 mb-12">
                    <a href="#" className="hover:text-lantern transition-colors transform hover:scale-110"><Instagram size={24} /></a>
                    <a href="#" className="hover:text-lantern transition-colors transform hover:scale-110"><Facebook size={24} /></a>
                    <a href="#" className="hover:text-lantern transition-colors transform hover:scale-110"><Twitter size={24} /></a>
                </div>

                {/* Copyright */}
                <div className="text-sm opacity-40 font-serif text-center">
                    <p>&copy; {new Date().getFullYear()} Joto Ramen. Nairobi, Kenya.</p>
                    <p className="mt-2 text-xs uppercase tracking-widest">Japan x Kenya</p>
                </div>
            </div>
        </footer>
    );
}
