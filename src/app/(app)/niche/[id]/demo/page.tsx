"use client";

import React, { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, ArrowRight, MessageSquare, Star, MapPin, Search, 
  Send, CheckCircle2, Heart, Camera, Mic, Music, Bell, ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

import { NICHE_DATA } from "@/lib/niche-data"; 

// ==========================================================
// 1. SOCIAL MEDIA MARKETING DEMO
// ==========================================================
const SocialMediaDemo = () => (
  <div className="min-h-screen bg-slate-50 font-sans flex flex-col justify-center py-24 px-4">
    <div className="max-w-sm mx-auto w-full aspect-[9/19] bg-white rounded-[2.5rem] border-8 border-slate-800 relative overflow-hidden shadow-2xl">
      <Image 
        src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000" 
        alt="Content Creation" fill className="object-cover opacity-90" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/30" />
      
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center text-white">
          <span className="font-semibold text-sm drop-shadow-md">Reels</span>
          <Camera size={22} className="drop-shadow-md" />
      </div>

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[85%] bg-white/95 backdrop-blur-sm text-slate-900 font-bold text-xl text-center p-4 rounded-xl shadow-lg">
          3 Tips for Consistent Growth
      </div>

      <div className="absolute bottom-24 right-4 flex flex-col gap-6 items-center text-white drop-shadow-md">
          <div className="flex flex-col items-center"><Heart size={28} className="fill-white" /><span className="text-xs font-semibold mt-1">124K</span></div>
          <div className="flex flex-col items-center"><MessageSquare size={26} /><span className="text-xs font-semibold mt-1">1.2K</span></div>
          <div className="flex flex-col items-center"><Send size={26} /><span className="text-xs font-semibold mt-1">45K</span></div>
      </div>

      <div className="absolute bottom-6 left-4 right-20 text-white">
          <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs border-2 border-white">C</div>
              <span className="font-bold text-sm drop-shadow-md">creator.academy</span>
              <span className="px-2 py-0.5 bg-blue-600 rounded-md text-[10px] font-semibold ml-1">Follow</span>
          </div>
          <p className="text-sm line-clamp-2 text-slate-100 drop-shadow-md">Learn how to structure your content to maximize retention and engagement... <span className="opacity-80 font-medium">more</span></p>
          <div className="flex items-center gap-2 mt-2 text-xs font-medium opacity-90 drop-shadow-md"><Music size={14}/> Educational Audio - Trending</div>
      </div>
    </div>
  </div>
);

// ==========================================================
// 2. LOCAL SEO & BUSINESS DEMO
// ==========================================================
const LocalSEODemo = () => (
  <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 flex flex-col items-center justify-center">
    <div className="max-w-xl w-full border border-slate-200 bg-white p-5 md:p-8 rounded-3xl shadow-xl relative overflow-hidden">
      
      <header className="mb-6 flex items-center gap-4 bg-slate-100 p-3 rounded-full border border-slate-200 shadow-sm">
        <Search size={20} className="text-slate-500 ml-2" />
        <span className="text-sm font-medium text-slate-700">best cafes near me</span>
        <div className="ml-auto w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white"><Mic size={14}/></div>
      </header>

      <div className="bg-white border-2 border-blue-500 rounded-2xl p-4 shadow-md relative">
        <div className="absolute -top-3 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            Ranked #1 (Your Client)
        </div>
        
        <div className="flex gap-4 mt-3">
            <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden shrink-0 border border-slate-200">
                <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=400" alt="Cafe" width={96} height={96} className="object-cover h-full" />
            </div>
            <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-900 leading-tight">The Roasters • Aesthetic Cafe</h3>
                <div className="flex items-center gap-1 mt-1 mb-2">
                    <span className="font-bold text-sm">4.9</span>
                    <div className="flex text-amber-400"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                    <span className="text-xs text-slate-500 ml-1">(1,240 reviews)</span>
                </div>
                <div className="text-xs text-slate-500 flex items-center gap-1 mb-4"><MapPin size={14} /> 0.8 km away • Open until 11 PM</div>
                <div className="flex gap-2">
                    <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs font-semibold px-5 shadow-sm">Directions</Button>
                    <Button size="sm" variant="outline" className="h-9 rounded-full text-xs font-semibold px-5 border-slate-300 text-slate-700">Call</Button>
                </div>
            </div>
        </div>
      </div>

      <div className="mt-5 space-y-3 opacity-60">
          {[1,2].map(i => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex gap-4">
                  <div className="w-16 h-16 bg-slate-200 rounded-lg shrink-0" />
                  <div>
                      <div className="font-semibold text-slate-700">Generic Coffee Shop</div>
                      <div className="text-xs text-slate-500 mt-1">3.2 ★ (12 reviews)</div>
                  </div>
              </div>
          ))}
      </div>
    </div>
  </div>
);

// ==========================================================
// 3. AFFILIATE MARKETING DEMO
// ==========================================================
const AffiliateDemo = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans p-4 md:p-12 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden h-[75vh] flex flex-col">
        
        {/* Chat Header */}
        <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <Bell size={20} />
            </div>
            <div>
                <h2 className="font-bold text-slate-900 leading-tight">Deals & Discounts Updates</h2>
                <p className="text-xs text-slate-500 font-medium">124,500 Subscribers</p>
            </div>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-hidden p-4 space-y-6 flex flex-col justify-end bg-slate-100/50">
            <div className="bg-white p-4 rounded-2xl rounded-tl-sm border border-slate-200 max-w-[90%] shadow-sm self-start">
                <div className="font-semibold text-blue-600 text-sm mb-2">Admin</div>
                <div className="relative aspect-video bg-slate-100 rounded-lg mb-3 flex items-center justify-center border border-slate-200">
                    <span className="text-lg font-bold text-slate-400">Product Preview</span>
                </div>
                <p className="text-sm leading-snug mb-3 font-medium text-slate-800">
                    Massive Price Drop Alert!<br/><br/>
                    Premium Wireless Headphones dropping to ₹1,499 from ₹4,999.
                </p>
                <p className="text-xs text-slate-500 mb-4">Claim fast before stock runs out. Link below 👇</p>
                
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm">
                    Buy Now (Affiliate Link)
                </Button>
                
                <div className="text-right text-[10px] text-slate-400 mt-2 font-medium">14:22 PM</div>
            </div>

            <div className="bg-green-50 border border-green-200 p-4 rounded-xl w-[90%] mx-auto text-center shadow-sm">
                <div className="text-xs font-semibold text-green-700 mb-1 uppercase tracking-wide">Affiliate Commission Today</div>
                <div className="text-2xl font-bold text-green-600">₹4,250</div>
            </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================================
// 4. FREELANCE PORTFOLIO DEMO
// ==========================================================
const FreelanceDemo = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Portfolio Card */}
          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-lg">
              <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-4">Live Portfolio</div>
              <h2 className="text-3xl font-bold leading-tight mb-3">Sarah Design</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Specializing in high-converting UI/UX and professional branding for startups.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                    <Image src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=400" alt="Work" width={200} height={150} className="object-cover w-full h-full"/>
                  </div>
                  <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                    <Image src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=400" alt="Work" width={200} height={150} className="object-cover w-full h-full"/>
                  </div>
              </div>
              <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold h-12 rounded-xl flex items-center justify-center gap-2">
                View Resume <ExternalLink size={16} />
              </Button>
          </div>

          {/* DM Script Card */}
          <div className="bg-blue-50 border border-blue-100 p-8 rounded-3xl shadow-sm">
              <div className="text-xs font-bold tracking-widest uppercase text-blue-600 mb-4 flex items-center gap-2">
                <Send size={16} /> Client Pitch Example
              </div>
              
              <div className="bg-white border border-slate-200 p-5 rounded-xl text-sm leading-relaxed mb-6 text-slate-700 shadow-sm">
                  "Hi [Client Name],<br/><br/>
                  I noticed your current landing page takes 4 seconds to load on mobile. I redesigned the top section to fix the conversion drop-off.<br/><br/>
                  Here is the link. Feel free to use it, or let me know if you want my help building it out."
              </div>

              <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="w-12 h-12 bg-green-50 text-green-600 border border-green-100 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24}/>
                  </div>
                  <div>
                      <div className="font-bold text-slate-900 text-sm">Response Rate: 42%</div>
                      <div className="text-xs font-medium text-slate-500 mt-1">Average Contract: ₹15,000</div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

// ==========================================================
// MAIN PAGE ROUTER
// ==========================================================
export default function LiveDemoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const activeNiche = useMemo(() => id ? NICHE_DATA[id] : undefined, [id]);

  const DemoView = useMemo(() => {
    if (id.includes("instagram") || id.includes("youtube") || id.includes("meme") || id.includes("influencer")) {
        return <SocialMediaDemo />;
    }
    if (id.includes("local") || id.includes("maps") || id.includes("swiggy") || id.includes("whatsapp") || id.includes("qr")) {
        return <LocalSEODemo />;
    }
    if (id.includes("affiliate") || id.includes("telegram") || id.includes("flipper") || id.includes("review")) {
        return <AffiliateDemo />;
    }
    if (id.includes("resume") || id.includes("dm") || id.includes("ghostwriter") || id.includes("promo") || id.includes("discord")) {
        return <FreelanceDemo />;
    }
    return <SocialMediaDemo />; // Fallback
  }, [id]);

  return (
    <div className="relative bg-slate-50 min-h-screen">
      
      {/* FLOATING PREVIEW HEADER */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-3xl">
        <div className="bg-white/90 backdrop-blur-md border border-slate-200 p-3 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3 pl-3">
             <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
             <span className="text-sm font-bold text-slate-800">Course Preview</span>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <Button 
              onClick={() => router.back()} 
              variant="ghost" 
              className="h-10 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-xl px-4"
            >
              <ArrowLeft size={16} className="mr-2 hidden sm:inline" /> Exit
            </Button>

            {activeNiche?.isFree ? (
                <Button 
                  onClick={() => router.push(`/niche/${id}`)} 
                  className="h-10 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm rounded-xl shadow-sm px-5"
                >
                  Start Free Course <ArrowRight size={16} className="ml-2 hidden sm:inline" />
                </Button>
            ) : (
                <Button 
                  onClick={() => router.push('/dashboard')} 
                  className="h-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-sm px-5"
                >
                  Enroll Now <ArrowRight size={16} className="ml-2 hidden sm:inline" />
                </Button>
            )}
          </div>
        </div>
      </div>

      <div className="animate-in fade-in duration-500">
        {DemoView}
      </div>

    </div>
  );
}