"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image"; 
import { useAuth } from "@/lib/context/auth-context"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TransitionLink } from "@/components/ui/transition-link";
import { 
  ArrowLeft, Send, Copy, Globe, Coins,
  Target, MessageCircle, Trophy, Briefcase, 
  User, Award, Link as LinkIcon
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

// ─── MOCK DATA (Replaces Firestore to prevent rules issues) ──────────────
const MOCK_MEMBERS = [
  { id: "1", username: "Rahul M.", credits: 14500, avatar: null },
  { id: "2", username: "Priya S.", credits: 12200, avatar: null },
  { id: "3", username: "Vikash Singh", credits: 9800, avatar: null },
  { id: "4", username: "Amit K.", credits: 8450, avatar: null },
  { id: "5", username: "Neha Patel", credits: 7200, avatar: null },
  { id: "6", username: "Rohan D.", credits: 6100, avatar: null },
];

const INITIAL_MESSAGES = [
  { id: "m1", text: "Has anyone tried the new local SEO strategy?", senderName: "Vikash Singh", isMe: false, time: "10:24 AM" },
  { id: "m2", text: "Yes! I pitched it to a local cafe yesterday and closed a ₹5k retainer.", senderName: "Priya S.", isMe: false, time: "10:30 AM" },
  { id: "m3", text: "That's awesome. Did you use the proposal template from module 2?", senderName: "Rahul M.", isMe: false, time: "10:35 AM" },
];

const MOCK_GIGS = [
  { id: "g1", title: "Local Gym Loyalty Setup", industry: "Retention SaaS", potential: "₹5,000" },
  { id: "g2", title: "Cafe Instagram Management", industry: "Social Media", potential: "₹8,000/mo" },
  { id: "g3", title: "Dental Clinic SEO", industry: "Local Search", potential: "₹12,000" },
];

export default function NetworkingPage() {
  const { user, userData } = useAuth();
  
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState("");
  const [affiliateLink, setAffiliateLink] = useState("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const credits = userData?.wallet?.credits ?? 0;

  // ─── SETUP AFFILIATE LINK ──────────────────────────────────────────────────
  useEffect(() => {
    if (typeof window !== "undefined" && user?.uid) {
      setAffiliateLink(`${window.location.origin}/auth/signup?ref=${user.uid}`);
    }
  }, [user]);

  // ─── LOCAL CHAT ACTION (No Firestore) ──────────────────────────────────────
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: Date.now().toString(),
      text: newMessage.trim(),
      senderName: userData?.username || "Me",
      isMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");
    
    // Auto-scroll
    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const copyAffiliateLink = () => {
    if (affiliateLink) {
      navigator.clipboard.writeText(affiliateLink);
      toast.success("Affiliate link copied to clipboard!");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-200">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm flex-none">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TransitionLink 
              href="/dashboard" 
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
            >
              <ArrowLeft size={20} />
            </TransitionLink>
            <div>
              <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Globe className="text-blue-600" />
                Network Hub
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 text-sm font-medium text-slate-600">
              <User size={16} /> 124 Online
            </div>
            <div className="flex items-center gap-2 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100 text-sm font-bold text-orange-800">
              <Award size={16} className="text-orange-600" />
              {credits.toLocaleString()} Pts
            </div>
          </div>
        </div>
      </header>

      {/* MAIN GRID */}
      <div className="flex-1 overflow-hidden p-4 md:p-6 relative z-10">
        <div className="max-w-[1600px] mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto lg:overflow-hidden pb-20 lg:pb-0">
          
          {/* LEFT: LEADERBOARD */}
          <div className="lg:col-span-3 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
             <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <Trophy className="text-orange-500" size={20} />
                <h2 className="font-bold text-slate-800">Top Earners</h2>
             </div>
             
             <ScrollArea className="flex-1 p-2">
                <div className="space-y-1">
                  {MOCK_MEMBERS.map((member, i) => (
                    <div key={member.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                      <div className="text-sm font-bold text-slate-400 w-5">#{i+1}</div>
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                        {member.username.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-slate-900 truncate">{member.username}</div>
                      </div>
                      <div className="text-xs font-bold text-orange-600">
                        {member.credits.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
             </ScrollArea>
          </div>

          {/* CENTER: COMMUNITY CHAT */}
          <div className="lg:col-span-6 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden relative h-[600px] lg:h-auto">
             <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                   <MessageCircle className="text-blue-600" size={20} />
                   <h2 className="font-bold text-slate-800">General Discussion</h2>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Live
                </div>
             </div>

             <ScrollArea className="flex-1 p-5">
                <div className="flex flex-col gap-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.isMe ? "self-end items-end" : "self-start items-start")}>
                      <div className="flex items-center gap-2 mb-1 px-1">
                        <span className="text-xs font-semibold text-slate-600">{msg.senderName}</span>
                        <span className="text-[10px] text-slate-400">{msg.time}</span>
                      </div>
                      <div className={cn(
                        "px-4 py-2.5 rounded-2xl text-sm shadow-sm",
                        msg.isMe ? "bg-blue-600 text-white rounded-tr-sm" : "bg-slate-100 text-slate-800 rounded-tl-sm border border-slate-200"
                      )}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
             </ScrollArea>

             <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-3">
                <Input 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 h-12 bg-slate-50 border-slate-200 focus:border-blue-500 rounded-xl"
                />
                <Button type="submit" disabled={!newMessage.trim()} className="h-12 w-12 sm:w-auto sm:px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shrink-0">
                  <span className="hidden sm:inline font-semibold mr-2">Send</span>
                  <Send size={18} />
                </Button>
             </form>
          </div>

          {/* RIGHT: OPPORTUNITIES & AFFILIATE */}
          <div className="lg:col-span-3 flex flex-col gap-6">
             
             {/* Affiliate Card */}
             <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <LinkIcon className="text-blue-600" size={20} />
                  <h3 className="font-bold text-slate-800">Your Referral Link</h3>
                </div>
                <p className="text-xs text-slate-500 mb-3">Share this link to earn points when friends join.</p>
                <div className="flex gap-2">
                  <Input value={affiliateLink} readOnly className="h-10 text-xs bg-slate-50 border-slate-200" />
                  <Button onClick={copyAffiliateLink} size="sm" className="h-10 bg-slate-800 hover:bg-slate-900 text-white shrink-0">
                    <Copy size={16} />
                  </Button>
                </div>
             </div>

             {/* Opportunities Board */}
             <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="text-emerald-600" size={20} />
                  <h3 className="font-bold text-slate-800">Active Opportunities</h3>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                   {MOCK_GIGS.map((gig) => (
                     <div key={gig.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 hover:border-blue-300 transition-colors">
                        <div className="font-bold text-sm text-slate-900 mb-1">{gig.title}</div>
                        <div className="text-xs text-slate-500 mb-3">{gig.industry} • Est: <span className="font-semibold text-emerald-600">{gig.potential}</span></div>
                        <Button size="sm" variant="outline" className="w-full h-8 text-xs font-semibold border-slate-300 text-slate-700 hover:bg-slate-100">
                          View Details
                        </Button>
                     </div>
                   ))}
                </div>
             </div>

          </div>
        </div>
      </div>
    </main>
  );
}