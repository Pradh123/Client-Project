import React from "react";

/**
 * SocialMediaMarketingServicePage.tsx
 * Finalized React + TypeScript + Tailwind component matching the user's detailed wireframe.
 * - Hero with platform UI snippets
 * - 4 main service cards (2x2 layout)
 * - Video mock (YouTube-style)
 * - Campaign gallery (Instagram-style grid)
 * - Pricing (3 X Twitter-style cards)
 * - FAQ (Facebook comment-style)
 * - Lead form
 * - Footer
 *
 * Drop into a React + Tailwind project. Replace placeholders with real assets and hook form actions as needed.
 */

const ORANGE = "#f77b37";
const YELLOW = "#fedd24";

export default function SocialMediaMarketingServicePage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased" style={{ fontFamily: `Lato, 'Open Sans', Oswald, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial` }}>

      {/* HERO */}
      <header className="py-24" style={{ background: `linear-gradient(135deg, ${ORANGE}20 0%, ${YELLOW}10 100%)` }}>
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'Open Sans' }}>Social Media Marketing – Unlocking Your Brand’s Digital Influence</h1>
          <p className="mt-3 text-slate-700 max-w-3xl mx-auto">We handle your socials so you can handle your business</p>

          <div className="mt-6 flex justify-center gap-4">
            <button className="rounded-2xl bg-[#f77b37] text-white px-6 py-3 font-medium">Let’s Work Together</button>
            <button className="rounded-2xl border px-6 py-3 font-medium">Explore Services</button>
          </div>

          {/* platform UI snippets */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm">
            {['Instagram','Facebook','X (Twitter)','LinkedIn','Threads','YouTube'].map((p) => (
              <div key={p} className="px-3 py-2 rounded-md bg-white border shadow-sm text-xs">{p}</div>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">
        {/* SERVICES OFFERED 2x2 (4 main columns represented) */}
        <section aria-labelledby="services-offered">
          <h2 id="services-offered" className="text-2xl font-semibold text-center">Services Offered</h2>
          <p className="text-center text-sm text-slate-600 mt-2">Organised in 2x2 grid — LinkedIn-profile card style previews</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {/* Card A: Optimization & Audits */}
            <article className="rounded-2xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold">Optimization & Audits</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700">
                <div>Social Media Optimization</div>
                <div>Bio Optimization</div>
                <div>Company/Personal Page Optimization</div>
                <div>Highlights Optimization</div>
                <div>Boosting/Ads Optimization</div>
                <div>Hashtag & Trends Research</div>
                <div>Competitor Research & Analysis</div>
                <div>Competitor Social Media Audit</div>
                <div>Market Gap Analysis</div>
              </div>
            </article>

            {/* Card B: Analytics & Reporting */}
            <article className="rounded-2xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold">Analytics & Reports</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700">
                <div>Monthly/Weekly Analytics Reports</div>
                <div>Growth Tracking Dashboards</div>
                <div>Platform-wise Performance Reports</div>
                <div>ROI & Engagement Analysis</div>
                <div>Engagement Strategy Reports</div>
                <div>Content Gap Identification</div>
              </div>
            </article>

            {/* Card C: Campaign Creation */}
            <article className="rounded-2xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold">Campaign Creation</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700">
                <div>Post Creation (Static & Reels)</div>
                <div>Video Campaigns</div>
                <div>Live Session Planning</div>
                <div>Story Scheduling</div>
                <div>Event-based Custom Content</div>
              </div>
            </article>

            {/* Card D: Strategy & Growth */}
            <article className="rounded-2xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold">Strategy & Growth</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700">
                <div>Engagement Strategy Reports</div>
                <div>Content Gap Identification</div>
                <div>Competitor Social Media Audit</div>
                <div>Market Gap Analysis</div>
                <div>Campaign Performance Optimization</div>
              </div>
            </article>
          </div>
        </section>

        {/* WHY WE ARE PERFECT - YouTube mock */}
        <section className="mt-12" aria-labelledby="why-we-are-perfect">
          <h3 id="why-we-are-perfect" className="text-2xl font-semibold text-center">Why We’re Built for Your Social Buzz</h3>
          <div className="mt-6 mx-auto max-w-4xl">
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video">
              <div className="absolute inset-0 flex items-center justify-center text-white text-4xl">▶</div>
            </div>
            <p className="text-center text-sm text-slate-600 mt-3">Watch how we transform brands online.</p>
          </div>
        </section>

        {/* CAMPAIGN GALLERY */}
        <section className="mt-16" aria-labelledby="campaigns">
          <h3 id="campaigns" className="text-2xl font-semibold text-center">Explore Our Most Viral Campaigns</h3>
          <p className="text-center text-sm text-slate-600 mt-2">A profile-style gallery of post thumbnails</p>

          <div className="mt-6 grid grid-cols-3 md:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="relative rounded-lg overflow-hidden bg-slate-100 h-44 group">
                <div className="absolute top-2 left-2 rounded-full bg-black/60 text-white px-2 py-1 text-xs">❤ 12.3k</div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/30 transition">View</div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className="mt-16" aria-labelledby="pricing">
          <h3 id="pricing" className="text-2xl font-semibold text-center">Plans That Scale With Your Growth</h3>
          <p className="text-center text-sm text-slate-600 mt-2">Choose a plan that fits your stage</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {/* Pro */}
            <div className="rounded-2xl border p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#f77b37] flex items-center justify-center text-white">P</div>
                <div>
                  <div className="font-semibold">PRO PLAN</div>
                  <div className="text-sm text-slate-600">₹8,999 / month</div>
                </div>
              </div>
              <ul className="mt-4 list-disc list-inside text-sm text-slate-700">
                <li>Instagram + Facebook</li>
                <li>Optimization + Setup</li>
                <li>Hashtag + Content Calendar</li>
                <li>20 Monthly Posts</li>
                <li>Daily Stories (2-3)</li>
                <li>Engagement Boost</li>
                <li>Guaranteed Organic Growth</li>
              </ul>
              <div className="mt-4 text-center">
                <button className="rounded-2xl bg-[#f77b37] text-white px-5 py-2">Choose Plan</button>
              </div>
            </div>

            {/* Ultra Pro */}
            <div className="rounded-2xl border p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#fedd24] flex items-center justify-center text-black">U</div>
                <div>
                  <div className="font-semibold">ULTRA PRO PLAN</div>
                  <div className="text-sm text-slate-600">₹15,999 / month</div>
                </div>
              </div>
              <ul className="mt-4 list-disc list-inside text-sm text-slate-700">
                <li>Includes Pro Plan +</li>
                <li>20+ Organic Leads</li>
                <li>Quora & Reddit Optimization</li>
                <li>Monthly Reports</li>
                <li>Email Marketing & Automation</li>
                <li>GMB, LinkedIn, YouTube Optimization</li>
                <li>Content Buckets + Shorts</li>
              </ul>
              <div className="mt-4 text-center">
                <button className="rounded-2xl bg-[#f77b37] text-white px-5 py-2">Choose Plan</button>
              </div>
            </div>

            {/* Premium */}
            <div className="rounded-2xl border p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-black flex items-center justify-center text-white">★</div>
                <div>
                  <div className="font-semibold">PREMIUM PLAN</div>
                  <div className="text-sm text-slate-600">₹19,999 / month</div>
                </div>
              </div>
              <ul className="mt-4 list-disc list-inside text-sm text-slate-700">
                <li>Includes Ultra Pro Plan +</li>
                <li>Full Customization</li>
                <li>Tailored Campaign Strategy</li>
                <li>Dedicated Creative & Ads Manager</li>
              </ul>
              <div className="mt-4 text-center">
                <button className="rounded-2xl bg-[#f77b37] text-white px-5 py-2">Choose Plan</button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section className="mt-16" aria-labelledby="faqs">
          <h3 id="faqs" className="text-2xl font-semibold text-center">Frequently Asked Questions</h3>
          <div className="mt-6 max-w-4xl mx-auto space-y-4">
            {[
              { q: 'How soon can I see results from social media marketing?', a: 'Timelines vary; typically 3-6 months for meaningful organic growth' },
              { q: 'Will I get a monthly report?', a: 'Yes — we provide regular reports with actionable insights' },
              { q: 'What if I want a custom plan?', a: 'Custom plans are available; we’ll scope it after an initial consult' },
              { q: 'Can I cancel anytime?', a: 'Yes — our contracts are flexible with clear notice periods' },
            ].map((item) => (
              <div key={item.q} className="rounded-lg border p-4 bg-white">
                <div className="font-medium">{item.q}</div>
                <div className="text-sm text-slate-600 mt-2">{item.a}</div>
              </div>
            ))}
          </div>
        </section>

        {/* LEAD FORM */}
        <section className="mt-16 py-12 rounded-2xl bg-slate-50">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h3 className="text-xl font-semibold">Ready to Level Up Your Socials?</h3>
            <p className="text-sm text-slate-700 mt-2">Tell us about your goals and we’ll create a plan</p>

            <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input aria-label="Name" placeholder="Name" className="rounded-xl border px-3 py-2" />
              <input aria-label="Email" placeholder="Email" type="email" className="rounded-xl border px-3 py-2" />
              <input aria-label="Phone" placeholder="Phone" className="rounded-xl border px-3 py-2" />
              <input aria-label="BusinessName" placeholder="Business Name" className="rounded-xl border px-3 py-2" />
              <select aria-label="Services" className="rounded-xl border px-3 py-2">
                <option>Social Media Marketing</option>
                <option>Content Strategy</option>
                <option>Paid Ads</option>
              </select>
              <textarea aria-label="Message" placeholder="Message" rows={4} className="col-span-1 md:col-span-2 rounded-xl border px-3 py-2" />

              <div className="col-span-1 md:col-span-2 text-center">
                <button className="rounded-2xl bg-[#f77b37] text-white px-6 py-3 font-medium">Let’s Go Viral</button>
              </div>
            </form>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t bg-slate-900 text-white py-10">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold">A Creative Square</h4>
            <p className="text-sm mt-2 text-slate-400">Igniting creativity, strategy & visibility</p>
          </div>

          <div>
            <h5 className="font-medium">Quick Links</h5>
            <ul className="mt-2 text-sm text-slate-400 space-y-1">
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h5 className="font-medium">Follow</h5>
            <div className="mt-2 flex gap-3 text-2xl">
              <span>📘</span>
              <span>📸</span>
              <span>💼</span>
            </div>
          </div>

          <div>
            <h5 className="font-medium">Contact</h5>
            <div className="mt-2 text-sm text-slate-400">
              <div>hello@creativesquare.com</div>
              <div>(212) 555-0134</div>
              <div>New York, USA</div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-500">Built with 💡 by A Creative Square • © {new Date().getFullYear()}</div>
      </footer>

    </div>
  );
}
