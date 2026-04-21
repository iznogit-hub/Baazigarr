"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Terminal, Zap, Crosshair, Users, ShieldCheck,
  LogOut, Globe, Moon, Sun, Briefcase
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { toast } from "sonner";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { play } = useSfx();
  const { userData } = useAuth();
  const { setTheme } = useTheme();

  const isAdmin = userData?.email === "iznoatwork@gmail.com";

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
        if (!open) play("hover");
      }
    };
    window.addEventListener("keydown", down);
    window.addEventListener("open-command-menu", () => setOpen(true));
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("open-command-menu", () => setOpen(true));
    };
  }, [play]);

  const runCommand = React.useCallback((command: () => unknown) => {
    play("click");
    setOpen(false);
    command();
  }, [play]);

  const handleLogout = async () => {
    play("off");
    setOpen(false);
    try {
      await signOut(auth);
      toast.success("CONNECTION_TERMINATED", { description: "You have been logged out." });
      router.push("/");
    } catch (error) {
      toast.error("SYSTEM_ERROR", { description: "Failed to terminate session." });
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Execute command or search terminal..." />
      <CommandList>
        <CommandEmpty>No directives found.</CommandEmpty>
        
        {userData ? (
          <>
            <CommandGroup heading="Operations">
              <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
                <Terminal className="mr-2 h-4 w-4 text-cyan-500" />
                <span>HQ // Command Center</span>
                <CommandShortcut>HQ</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => runCommand(() => router.push("/store"))}>
                <Zap className="mr-2 h-4 w-4 text-yellow-500" />
                <span>The Armory // Upgrades</span>
                <CommandShortcut>UPG</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => runCommand(() => router.push("/niche"))}>
                <Crosshair className="mr-2 h-4 w-4 text-red-500" />
                <span>Target Matrix // Deployments</span>
                <CommandShortcut>TGT</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator className="bg-white/10" />
            <CommandGroup heading="Network">
              <CommandItem onSelect={() => runCommand(() => router.push("/council"))}>
                <Users className="mr-2 h-4 w-4 text-purple-500" />
                <span>Syndicate // Ledger</span>
              </CommandItem>
              <CommandItem onSelect={() => runCommand(() => router.push("/dossier"))}>
                <Briefcase className="mr-2 h-4 w-4 text-blue-500" />
                <span>Dossier // Settings</span>
              </CommandItem>
            </CommandGroup>
          </>
        ) : (
          <CommandGroup heading="Public">
            <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
              <Globe className="mr-2 h-4 w-4 text-green-500" />
              <span>Public Landing Page</span>
            </CommandItem>
          </CommandGroup>
        )}

        {isAdmin && (
           <>
            <CommandSeparator className="bg-white/10" />
            <CommandGroup heading="God Mode">
                <CommandItem onSelect={() => runCommand(() => router.push("/overseer"))} className="data-[selected=true]:bg-red-900/20 data-[selected=true]:text-red-500">
                    <ShieldCheck className="mr-2 h-4 w-4 text-red-600" />
                    <span className="text-red-500 font-bold">Overseer Panel</span>
                    <CommandShortcut>GOD</CommandShortcut>
                </CommandItem>
            </CommandGroup>
           </>
        )}

        {userData && (
            <>
                <CommandSeparator className="bg-white/10" />
                <CommandGroup>
                    <CommandItem onSelect={handleLogout} className="data-[selected=true]:bg-red-900/10">
                        <LogOut className="mr-2 h-4 w-4 text-red-500" />
                        <span>Terminate Session</span>
                    </CommandItem>
                </CommandGroup>
            </>
        )}
      </CommandList>
      <div className="border-t border-white/10 p-2 bg-black text-[10px] text-gray-600 font-mono flex justify-between items-center uppercase">
         <span>LOYALTIES_OS v1.0</span>
         <div className="flex gap-2"><span>CMD</span><span>K</span></div>
      </div>
    </CommandDialog>
  );
}