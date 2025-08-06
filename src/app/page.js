'use client'; // Makes the component interactive

import React, { useState } from 'react'; // Import useState for interactivity
import Link from 'next/link'; // Restoring these constants fixes the "subcategories is not defined" crash


const categories = ["community", "disc. forums", "for sale", "gigs", "housing", "jobs", "resumes", "services"];
const subcategories = {
  jobs: ["all jobs", "admin/office", "business", "customer service", "education", "engineering", "finance", "healthcare", "legal", "marketing", "real estate", "sales", "tech support", "web design"],
  community: ["events", "lost+found", "musicians", "pets", "volunteers"],
  'for sale': ["antiques", "appliances", "auto parts", "baby+kid", "books", "cars+trucks", "computers", "electronics", "farm+garden", "furniture", "jewelry", "motorcycles", "phones", "tools"],
  housing: ["apts / housing", "housing swap", "office / commercial", "parking / storage", "real estate for sale", "rooms / shared", "vacation rentals"],
  services: ["automotive", "creative", "financial", "legal", "lessons", "marine", "pet", "real estate", "skilled trade", "travel/vac"],
  gigs: ["computer", "creative", "crew", "domestic", "event", "labor", "talent", "writing"],
  resumes: ["post your resume here"],
  'disc. forums': ["android", "apple", "arts", "autos", "beauty", "celebs", "computers", "food", "garden", "hairstyles", "health", "history", "jobs", "jokes", "legal", "money", "music", "nigeria", "parenting", "pets", "phones", "politics", "religion", "science", "sports", "tech", "travel"]
};


export default function HomePage() {
  // State to manage the user's selected category
  const [activeCategory, setActiveCategory] = useState("jobs");
  // State to manage which accordion is open on the desktop view
  const [openAccordion, setOpenAccordion] = useState(null);

  const handleAccordionToggle = (accordionName) => {
    // If the clicked accordion is already open, close it. Otherwise, open it.
    setOpenAccordion(openAccordion === accordionName ? null : accordionName);
  };

  return (
    <div>
      {/* === MOBILE VIEW LAYOUT === */}
      <div className="flex md:hidden w-full border-t" style={{ height: 'calc(100vh - 100px)' }}>
        <div className="w-3/5 p-2 text-right overflow-y-auto">
          <ul>
            {(subcategories[activeCategory] || []).map((sub) => (
              <li key={sub} className="py-0.5 leading-relaxed">
                <Link href={`/${activeCategory}/${sub.replace(/\s+/g, '-')}`}>{sub}</Link>
              </li>
            ))}
          </ul>
        </div>
        <aside className="w-2/5 py-2 text-left bg-green-50 shadow-md"
                 style={{ backgroundColor: 'rgba(102, 204, 102, 0.3)' }}>
          <ul>
            {categories.sort().map((cat) => (
              <li key={cat} className={`my-0.5 rounded leading-relaxed ${activeCategory === cat ? 'bg-white' : ''}`}>
                <button onClick={() => setActiveCategory(cat)} className="block w-full text-left p-1 text-base capitalize">
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* === TABLET & DESKTOP VIEW LAYOUT === */}
      <div className="hidden md:flex h-full w-full max-w-screen-xl mx-auto px-4 py-4 space-x-6">
        {/* Left Column */}
        <aside className="w-2/12 p-4 rounded-lg bg-green-50/50 shadow-md">
          <Link href="/post" className="block text-lg font-bold text-blue-700 hover:underline mb-6">
            ✓ Post an Ad
          </Link>

          {/* Accordion Section */}
          <div className="space-y-2">
            <div>
              <button onClick={() => handleAccordionToggle('towns')} className="font-bold text-gray-700 w-full text-left flex items-center">
                <span className="w-4">{openAccordion === 'towns' ? '▼' : '▶'}</span> Nigerian Towns
              </button>
              {openAccordion === 'towns' && (
                <div className="pt-2 pl-4 text-sm text-gray-600">
                  <p>(List of nearby towns will appear here)</p>
                </div>
              )}
            </div>
            <div>
              <button onClick={() => handleAccordionToggle('lgas')} className="font-bold text-gray-700 w-full text-left flex items-center">
                <span className="w-4">{openAccordion === 'lgas' ? '▼' : '▶'}</span> Nigerian LGAs
              </button>
              {openAccordion === 'lgas' && (
                <div className="pt-2 pl-4 text-sm text-gray-600">
                  <p>(List of nearby LGAs will appear here)</p>
                </div>
              )}
            </div>
            <div>
              <button onClick={() => handleAccordionToggle('states')} className="font-bold text-gray-700 w-full text-left flex items-center">
                <span className="w-4">{openAccordion === 'states' ? '▼' : '▶'}</span> Nigerian States
              </button>
              {openAccordion === 'states' && (
                <div className="pt-2 pl-4 text-sm text-gray-600">
                  <p>(List of nearby states will appear here)</p>
                </div>
              )}
            </div>
            <div>
              <button onClick={() => handleAccordionToggle('zones')} className="font-bold text-gray-700 w-full text-left flex items-center">
                <span className="w-4">{openAccordion === 'zones' ? '▼' : '▶'}</span> Geopolitical Zones
              </button>
              {openAccordion === 'zones' && (
                <div className="pt-2 pl-4 text-sm text-gray-600">
                  <p>(List of geopolitical zones will appear here)</p>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Center Column - Updated with Category Grid and corrected colors */}
        <div className="w-7/12 px-6">
          <div className="grid grid-cols-4 gap-x-8 gap-y-6">
            {categories.map((category) => (
              <div key={category}>
                <Link href={`/${category.replace(/\s+/g, '-')}`} className="text-center">
                  <h2 className="font-bold text-black hover:underline cursor-pointer capitalize">
                    {category}
                  </h2>
                </Link>
                <ul className="text-sm text-center space-y-1 mt-1">
                  {(subcategories[category] || []).slice(0, 5).map((sub) => (
                    <li key={sub}>
                      <Link href={`/${category.replace(/\s+/g, '-')}/${sub.replace(/\s+/g, '-')}`} className="hover:underline">
                        {sub}
                      </Link>
                    </li>
                  ))}
                  {(subcategories[category] || []).length > 5 && (
                      <li className="text-xs text-gray-400">...and more</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <aside className="w-3/12 p-4 rounded-lg bg-green-50/50 shadow-md ">
          <p className="text-center">(Calendar and Tools will go here)</p>
        </aside>
      </div>
    </div>
  );
}