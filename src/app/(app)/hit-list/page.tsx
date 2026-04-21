"use client";

import React, { useState } from "react";
import { 
  ArrowLeft, MessageSquare, Trophy, Megaphone, 
  ThumbsUp, MessageCircle, User, Award, Calendar, ChevronRight
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context"; 
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/components/ui/transition-link";

// --- MOCK DATA (To be replaced with your Firebase fetches later) ---

const MOCK_DISCUSSIONS = [
  { id: 1, author: "Rahul M.", avatar: "RM", time: "2 hours ago", title: "How to get the first 100 followers on a new page?", content: "I just started the Social Media Marketing module. Any practical tips for getting those initial followers without spending money on ads?", likes: 24, replies: 8 },
  { id: 2, author: "Priya S.", avatar: "PS", time: "5 hours ago", title: "Finished the Canva Design Course!", content: "Just wanted to say the recent module on thumbnail design was super helpful. I've already started getting clients from local shops.", likes: 56, replies: 12 },
  { id: 3, author: "Amit K.", avatar: "AK", time: "1 day ago", title: "Doubt regarding freelance billing", content: "When pitching to a local client, do you guys charge per post or a monthly retainer? What works better in Tier 2 cities?", likes: 18, replies: 5 },
];

const MOCK_LEADERBOARD = [
  { id: 1, name: "Naina Sharma", points: 15400, badge: "Gold" },
  { id: 2, name: "Vikash Singh", points: 14250, badge: "Silver" },
  { id: 3, name: "Anjali Gupta", points: 13800, badge: "Bronze" },
  { id: 4, name: "Mohammed R.", points: 12100, badge: "Member" },
  { id: 5, name: "Sneha P.", points: 11950, badge: "Member" },
];

const MOCK_ANNOUNCEMENTS = [
  { id: 1, date: "Oct 24, 2026", title: "🔥 New Course Drop: Video Editing Basics", content: "Learn how to edit reels directly on your smartphone. The course is free for the first 500 users who enroll!" },
  { id: 2, date: "Oct 20, 2026", title: "Live Q&A Session this Sunday", content: "Join our top instructors for a live session on finding freelance clients. Link will be shared here 1 hour before the event." },
];

export default function CommunityHubPage() {
  const { userData } = useAuth();
  const [activeTab, setActiveTab] = useState<"DISCUSSIONS" | "LEADERBOARD" | "ANNOUNCEMENTS">("DISCUSSIONS");

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 selection:bg-blue-200">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TransitionLink 
              href="/dashboard" 
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
            >
              <ArrowLeft size={20} />
            </TransitionLink>
            <h1 className="text-xl font-bold text-slate-800">Community Hub</h1>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg hidden sm:flex">
            + New Post
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* TAB NAVIGATION */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveTab("DISCUSSIONS")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${activeTab === "DISCUSSIONS" ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <MessageSquare size={18} /> Discussions
          </button>
          <button 
            onClick={() => setActiveTab("LEADERBOARD")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${activeTab === "LEADERBOARD" ? "bg-orange-50 text-orange-700" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <Trophy size={18} /> Leaderboard
          </button>
          <button 
            onClick={() => setActiveTab("ANNOUNCEMENTS")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${activeTab === "ANNOUNCEMENTS" ? "bg-green-50 text-green-700" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <Megaphone size={18} /> Announcements
          </button>
        </div>

        {/* TAB CONTENT: DISCUSSIONS */}
        {activeTab === "DISCUSSIONS" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Mobile New Post Button */}
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl h-12 mb-4 sm:hidden">
              Ask a Question
            </Button>

            {MOCK_DISCUSSIONS.map((post) => (
              <div key={post.id} className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-700 font-bold flex items-center justify-center rounded-full text-sm">
                    {post.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{post.author}</div>
                    <div className="text-xs text-slate-500">{post.time}</div>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{post.title}</h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{post.content}</p>
                <div className="flex items-center gap-6 border-t border-slate-100 pt-4 text-slate-500 text-sm font-medium">
                  <div className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                    <ThumbsUp size={16} /> {post.likes} Likes
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                    <MessageCircle size={16} /> {post.replies} Replies
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB CONTENT: LEADERBOARD */}
        {activeTab === "LEADERBOARD" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-orange-50 p-6 border-b border-orange-100 text-center">
              <Trophy size={48} className="text-orange-500 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-orange-900">Top Learners</h2>
              <p className="text-orange-700 text-sm mt-1">Earn reward points by completing courses to climb the ranks.</p>
            </div>
            
            <div className="divide-y divide-slate-100">
              {MOCK_LEADERBOARD.map((user, index) => (
                <div key={user.id} className="p-4 sm:p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className={`w-8 font-bold text-lg text-center ${index < 3 ? 'text-orange-500' : 'text-slate-400'}`}>
                    #{index + 1}
                  </div>
                  <div className="w-10 h-10 bg-slate-100 text-slate-600 flex items-center justify-center rounded-full shrink-0">
                    <User size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900">{user.name}</div>
                    <div className="text-xs text-slate-500">{user.badge}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-slate-900 flex items-center justify-end gap-1">
                      {user.points.toLocaleString()} <Award size={16} className="text-blue-500" />
                    </div>
                    <div className="text-xs text-slate-500">Points</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONTENT: ANNOUNCEMENTS */}
        {activeTab === "ANNOUNCEMENTS" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {MOCK_ANNOUNCEMENTS.map((announcement) => (
              <div key={announcement.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-6">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                  <Megaphone size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                    <Calendar size={14} /> {announcement.date}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{announcement.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{announcement.content}</p>
                  <Button variant="ghost" className="text-blue-600 font-semibold p-0 h-auto flex items-center gap-1">
                    Read More <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}