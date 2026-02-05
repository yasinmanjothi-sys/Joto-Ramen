'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

type Category = 'ramen' | 'appetizers' | 'rice & sides' | 'toppings';

const menuItems = {
    ramen: [
        { name: "Special Shoyu", desc: "Soy sauce based broth.", price: "1850" },
        { name: "Special Miso", desc: "Fermented bean paste broth.", price: "1850" },
        { name: "Special Paitan", desc: "Rich creamy white soup.", price: "1850" },
        { name: "Special Mala", desc: "Spicy numbing soup.", price: "1850" },
        { name: "Black Garlic Bomb", desc: "Rich garlic flavor.", price: "1850" },
        { name: "Special Vegan", desc: "Plant-based broth.", price: "1850" },
        { name: "Simple Ramen", desc: "Shoyu, Miso, or Paitan.", price: "1298" },
        { name: "Kid's Ramen", desc: "Shoyu, Miso, or Paitan. Smaller portion.", price: "998" },
    ],
    appetizers: [
        { name: "Edamame", desc: "Lightly salted quick menu.", price: "398" },
        { name: "Spicy Cucumber", desc: "Hot and refreshing.", price: "398" },
        { name: "Kimchi", desc: "Home-made, full of umami.", price: "398" },
        { name: "Nikujaga", desc: "Japanese stewed meat and potatoes.", price: "498" },
        { name: "Fried Yam", desc: "Crispy outside, juicy inside.", price: "498" },
        { name: "Crispy Okra & Seaweed", desc: "Crunchy texture.", price: "598" },
        { name: "Agedashi Dofu", desc: "Deep fried tofu in broth.", price: "598" },
        { name: "Panko Corn", desc: "Perfect balance of crunchiness and juiciness.", price: "598" },
        { name: "Ox Tongue", desc: "Chewy pan fried ox tongue.", price: "998" },
        { name: "Mapo Tofu", desc: "Spicy tofu. Recommended with rice.", price: "1098" },
        { name: "Crispy Chicken w/ Sweet Sauce", desc: "Chinese style fried chicken.", price: "1098" },
    ],
    'rice & sides': [
        { name: "Dumplings (5pcs)", desc: "Pork, Chicken, Vegan, or Pork & Herbs.", price: "798" },
        { name: "Pork & Prawn Dumplings", desc: "5 pieces.", price: "998" },
        { name: "Original Karaage", desc: "Japanese fried chicken.", price: "1098" },
        { name: "Char Siu Bowl", desc: "Homemade char siu pork with rice.", price: "1098" },
        { name: "Karaage Don", desc: "Fried chicken, rice, and mayo.", price: "1298" },
        { name: "Fried Rice (Egg)", desc: "", price: "1098" },
        { name: "Fried Rice (Pork Char-siu)", desc: "", price: "1298" },
        { name: "Curry Rice", desc: "Original curry rice.", price: "1598" },
        { name: "Tenshinhan (Char Siu)", desc: "Crab stick omelette on rice with char siu.", price: "1398" },
    ],
    toppings: [
        { name: "Braised Pork Belly", desc: "", price: "198" },
        { name: "Soft Boiled Egg", desc: "Flavored egg.", price: "198" },
        { name: "Vegetables", desc: "Spinach, Corn, Bamboo Shoot, Seaweed, or Spring Onion.", price: "98" },
        { name: "Minced Pork", desc: "", price: "198" },
        { name: "Butter", desc: "", price: "98" },
        { name: "Half Extra Noodle", desc: "", price: "148" },
        { name: "Gluten Free Noodle", desc: "Substitute.", price: "400" },
        { name: "Special Spicy Sauce", desc: "", price: "100" },
    ]
};

export default function Menu() {
    const [activeTab, setActiveTab] = useState<Category>('ramen');

    return (
        <section className="relative py-24 bg-paper pattern-kumo">
            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold uppercase mb-4">The Menu</h2>
                    <p className="font-serif italic text-ink/70">Authentic flavors from Joto Ramen.</p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center mb-12 gap-6">
                    {(Object.keys(menuItems) as Category[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={clsx(
                                "text-lg font-bold uppercase tracking-widest pb-2 border-b-2 transition-colors",
                                activeTab === tab
                                    ? "text-lantern border-lantern"
                                    : "text-ink/40 border-transparent hover:text-ink"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 shadow-lg border-2 border-ink/5 rotate-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 gap-6">
                                {menuItems[activeTab].map((item, index) => (
                                    <div key={index} className="flex justify-between items-baseline border-b border-dashed border-ink/20 pb-4 last:border-0 last:pb-0">
                                        <div className="pr-4">
                                            <h3 className="text-xl font-bold uppercase text-ink">{item.name}</h3>
                                            {item.desc && <p className="font-serif text-ink/70 text-sm mt-1">{item.desc}</p>}
                                        </div>
                                        <span className="text-gold font-bold text-lg whitespace-nowrap">{item.price} KES</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
