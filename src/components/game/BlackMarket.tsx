"use client";

import React from "react";
import { useGameStore } from "@/store/gameStore";
import { ShoppingCart, Map, User } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

export default function BlackMarket() {
  const { setViewState } = useGameStore();

  const operativeAvatars = [
    {
      id: "a1",
      name: "The Ghost",
      type: "Infiltrator",
      desc: "Leaves no trace on the ledger.",
    },
    {
      id: "a2",
      name: "High Roller",
      type: "Whale",
      desc: "Intimidates AI Agents instantly.",
    },
  ];

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-8">
      <div className="flex items-center gap-3 mb-6 border-b border-white/8 pb-4">
        <ShoppingCart className="text-purple-500" size={22} />
        <h2 className="text-2xl font-black uppercase text-white tracking-widest">
          Black Market
        </h2>
      </div>

      <Tabs defaultValue="avatars" className="flex-1 flex flex-col min-h-0">
        <TabsList className="bg-black/50 border border-white/8 rounded-lg p-1 w-fit mb-4">
          <TabsTrigger value="avatars">
            <User size={13} className="mr-2" /> Avatars
          </TabsTrigger>
          <TabsTrigger value="turfs">
            <Map size={13} className="mr-2" /> Turfs
          </TabsTrigger>
          <TabsTrigger value="vip" className="text-purple-400">
            VIP Access
          </TabsTrigger>
        </TabsList>

        <TabsContent value="avatars" className="flex-1 min-h-0 outline-none">
          <ScrollArea className="h-full pr-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20">
              {operativeAvatars.map((avatar) => (
                <div
                  key={avatar.id}
                  className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 flex items-start gap-4 hover:border-purple-500/45 transition-colors"
                >
                  <div className="w-16 h-16 rounded-xl bg-black border border-white/8 flex items-center justify-center flex-shrink-0">
                    <User className="text-neutral-500" size={22} />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="text-[10px] text-purple-500 font-black uppercase tracking-widest mb-1">
                      {avatar.type}
                    </div>
                    <h3 className="text-white font-black uppercase text-sm mb-1">
                      {avatar.name}
                    </h3>
                    <p className="text-neutral-400 text-xs mb-3">{avatar.desc}</p>
                    <Button variant="outline" size="sm" className="w-full text-xs rounded-lg">
                      Acquire
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="turfs" className="flex-1 outline-none text-center pt-10">
          <p className="font-mono text-neutral-500 uppercase tracking-widest text-sm">
            New environments pending deployment.
          </p>
        </TabsContent>

        <TabsContent value="vip" className="flex-1 outline-none">
          <div className="p-8 border border-purple-500/30 bg-purple-950/15 rounded-xl flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-black uppercase text-white mb-4">
              Lifetime Syndicate Pass
            </h2>
            <Button variant="pink" className="rounded-xl">
              Secure Access (₹49)
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}