"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { 
  ArrowDown, ArrowUp, Coins, Eye, Hand, Zap, 
  RefreshCw, Layers, Flame, Trophy, Crown, Sparkles, Dices, ShieldAlert, SplitSquareHorizontal, Shuffle, EyeOff, ListOrdered, Grid
} from "lucide-react";

interface ActionConsoleProps {
  gameType: string;
  gameState: any; 
  onAction: (action: string, payload?: any) => void;
  disabled?: boolean;
  selectedCardIndices?: number[];
  setSelectedCardIndices?: (indices: number[]) => void;
}

// Mono Pink primary, destructive fold/loss, outline secondary
const PK = "flex-1 h-10 sm:h-11 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider rounded-none shadow-[0_0_14px_rgba(255,182,204,0.3)] cursor-pointer active:scale-95 transition-transform flex items-center justify-center";
const PK2 = "flex-[2] h-10 sm:h-11 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider rounded-none shadow-[0_0_14px_rgba(255,182,204,0.3)] cursor-pointer active:scale-95 transition-transform flex items-center justify-center";
const SEC = "flex-1 h-10 sm:h-11 border border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-xs uppercase tracking-wider rounded-none hover:bg-[#FFB6CC]/10 backdrop-blur-sm cursor-pointer active:scale-95 transition-transform flex items-center justify-center";
const FOLD = "flex-1 h-10 sm:h-11 bg-[#d1485a] hover:bg-[#b83a4a] text-white font-black text-xs uppercase tracking-wider rounded-none cursor-pointer active:scale-95 transition-transform flex items-center justify-center";

const ACTION_DESCRIPTIONS: Record<string, { label: string; text: string; sound: string }> = {
  // Teen Patti
  PACK: { label: "FOLDED HAND", text: "✋ Aapne hand fold kar diya.", sound: "click" },
  SEE_CARDS: { label: "CARDS SEEN", text: "👁️ Cards dekh liye! Ab Chaal/Show khelo.", sound: "card_deal" },
  CHAAL: { label: "CHAAL BET", text: "⚡ Chaal bet place kar diya!", sound: "bet" },
  BLIND: { label: "BLIND BET", text: "🔥 Blind bet place hua!", sound: "bet" },
  SHOW: { label: "FORCE SHOWDOWN", text: "👑 Force Showdown request sent!", sound: "win" },

  // Poker
  FOLD: { label: "HAND FOLDED", text: "✋ Hand fold kar diya.", sound: "click" },
  CHECK: { label: "CHECKED", text: "🛡️ Check! Turn passed.", sound: "click" },
  CALL: { label: "CALLED WAGER", text: "⚡ Wager Call kar diya!", sound: "bet" },
  RAISE: { label: "RAISED POT", text: "🔥 Pot raise kar diya!", sound: "bet" },

  // Blackjack
  HIT: { label: "HIT CARD", text: "🎴 Deck se 1 card liya!", sound: "card_deal" },
  STAND: { label: "STOOD HAND", text: "🛡️ Stand! Current total lock ho gaya.", sound: "click" },
  DOUBLE_DOWN: { label: "DOUBLE DOWN", text: "🔥 Bet double kar ke 1 final card draw hua!", sound: "win" },

  // Rummy
  DRAW_DECK: { label: "DRAWN FROM DECK", text: "🎴 Main Deck se card draw kiya!", sound: "card_deal" },
  DRAW_DISCARD: { label: "DRAWN FROM DISCARD", text: "🃏 Discard Pile se top card uthaya!", sound: "card_deal" },
  DISCARD: { label: "CARD DISCARDED", text: "🎯 Card Table par discard kar diya. Target ka turn!", sound: "card_deal" },
  DECLARE: { label: "DECLARATION SENT", text: "👑 Indian Rummy meld verify ho raha h!", sound: "win" },
  SORT_HAND: { label: "HAND SORTED", text: "✨ Cards Suit aur Rank me organize ho gaye!", sound: "card_deal" },

  // Hi-Lo
  GUESS_HIGHER: { label: "GUESSED HIGHER", text: "⬆️ Higher value guess kiya!", sound: "bet" },
  GUESS_LOWER: { label: "GUESSED LOWER", text: "⬇️ Lower value guess kiya!", sound: "bet" },

  // Andar Bahar
  BET_ANDAR: { label: "BET ON ANDAR", text: "🔵 Andar spot par wager daala!", sound: "bet" },
  BET_BAHAR: { label: "BET ON BAHAR", text: "🔴 Bahar spot par wager daala!", sound: "bet" },

  // Baccarat
  BET_PLAYER: { label: "BET ON PLAYER", text: "🔵 Player hand par bet placed!", sound: "bet" },
  BET_BANKER: { label: "BET ON BANKER", text: "🔴 Banker hand par bet placed!", sound: "bet" },
  BET_TIE: { label: "BET ON TIE", text: "🟡 Tie spot par wager daala!", sound: "bet" },

  // War
  BATTLE: { label: "WAR BATTLE", text: "⚔️ Battle initiated!", sound: "bet" },
  SURRENDER: { label: "SURRENDERED", text: "✋ Surrendered round.", sound: "click" },

  // Generic
  DEFAULT: { label: "ACTION EXECUTED", text: "⚡ Turn complete ho gaya!", sound: "bet" }
};

import { useLanguage } from "@/lib/context/language-context";

export default function ActionConsole({ 
  gameType, gameState, onAction, disabled, selectedCardIndices, setSelectedCardIndices 
}: ActionConsoleProps) {
  const { play } = useSfx();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [bidInput, setBidInput] = useState<string>("A");

  const handleAction = (action: string, payload?: any) => {
    const meta = ACTION_DESCRIPTIONS[action] || ACTION_DESCRIPTIONS.DEFAULT;
    
    // Audio & Haptic Feedback
    if (meta.sound === "win" || action.includes("SHOW") || action.includes("WIN") || action.includes("DECLARE")) {
      play("win");
      triggerHaptic("win");
    } else if (meta.sound === "card_deal" || action.includes("DRAW") || action.includes("DISCARD") || action.includes("HIT")) {
      play("card_deal");
      triggerHaptic("heavy");
    } else if (meta.sound === "click" || action.includes("FOLD") || action.includes("PACK") || action.includes("STAND")) {
      play("click");
      triggerHaptic("tap");
    } else {
      play("bet");
      triggerHaptic("heavy");
    }

    // Textual Toast Notification Feedback
    toast.success(meta.label, {
      description: meta.text,
      duration: 2000,
    });

    onAction(action, payload);
  };

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <div className={cn(
      "w-full bg-[#080508]/97 border-t-2 border-[#FFB6CC]/25 p-1.5 sm:p-2 flex flex-wrap gap-1.5 sm:gap-2 items-center justify-center backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.9)] [clip-path:polygon(0_12px,12px_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]",
      disabled && "opacity-40 pointer-events-none transition-opacity"
    )}>
      {children}
    </div>
  );

  switch (gameType) {
    case "TEEN_PATTI":
      return (
        <Wrapper>
          <button className={FOLD} onClick={() => handleAction("PACK")}>
            <Hand size={16} className="mr-1.5 inline" /> {isEn ? "Fold" : "Fold (Pack)"}
          </button>
          {gameState.playerState?.isBlind && (
            <button className={SEC} onClick={() => handleAction("SEE_CARDS")}>
              <Eye size={16} className="mr-1.5 inline" /> {isEn ? "See Cards" : "Cards Dekho"}
            </button>
          )}
          <button className={PK2} onClick={() => handleAction(gameState.playerState?.isBlind ? "BLIND" : "CHAAL")}>
            <Zap size={16} className="mr-1.5 inline" /> {gameState.playerState?.isBlind ? (isEn ? "Blind Bet" : "Blind Bet") : (isEn ? "Chaal Wager" : "Chaal Bet")}
          </button>
          <button className="w-full h-9 sm:h-10 text-xs font-black uppercase tracking-widest rounded-none mt-1 bg-[#FFB6CC]/10 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC]/20 transition-all cursor-pointer flex items-center justify-center" onClick={() => handleAction("SHOW")}>
            <Trophy size={16} className="mr-1.5 inline" /> {isEn ? "Force Showdown" : "Showdown Karo"}
          </button>
        </Wrapper>
      );

    case "POKER":
      return (
        <Wrapper>
          <div className="w-full flex justify-between gap-1 mb-1.5 px-1">
            {["MIN", "2X", "HALF POT", "ALL-IN"].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleAction("RAISE", { preset })}
                className="flex-1 py-1 bg-[#1a1214] border border-[#FFB6CC]/20 text-[9px] font-mono font-black text-[#FFB6CC] hover:bg-[#FFB6CC]/15 active:scale-95 transition-all cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
          <div className="flex w-full gap-2">
            <button className={FOLD} onClick={() => handleAction("FOLD")}>Fold</button>
            <button className={SEC} onClick={() => handleAction("CHECK")}>Check</button>
            <button className={PK2} onClick={() => handleAction("CALL")}>Call / Raise</button>
          </div>
        </Wrapper>
      );

    case "BLACKJACK":
      return (
        <Wrapper>
          <button className={SEC} onClick={() => handleAction("HIT")}>
            <Sparkles size={16} className="mr-1.5 inline" /> Hit
          </button>
          <button className={PK} onClick={() => handleAction("STAND")}>
            <Hand size={16} className="mr-1.5 inline" /> Stand
          </button>
          <button className={PK2} onClick={() => handleAction("DOUBLE_DOWN")}>
            <Flame size={16} className="mr-1.5 inline" /> Double Down
          </button>
        </Wrapper>
      );

    case "HI_LO":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("GUESS_HIGHER")}>
            <ArrowUp size={16} className="mr-1.5 inline" /> Higher
          </button>
          <button className={SEC} onClick={() => handleAction("GUESS_LOWER")}>
            <ArrowDown size={16} className="mr-1.5 inline" /> Lower
          </button>
        </Wrapper>
      );

    case "ANDAR_BAHAR":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("BET_ANDAR")}>
            Andar
          </button>
          <button className={FOLD} onClick={() => handleAction("BET_BAHAR")}>
            Bahar
          </button>
        </Wrapper>
      );

    case "BACCARAT":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("BET_PLAYER")}>Player</button>
          <button className={SEC} onClick={() => handleAction("BET_TIE")}>Tie</button>
          <button className={FOLD} onClick={() => handleAction("BET_BANKER")}>Banker</button>
        </Wrapper>
      );

    case "RUMMY":
      return (
        <Wrapper>
          <div className="w-full flex gap-2 items-center">
            {!gameState.playerState?.hasDrawnThisTurn ? (
              <>
                <button className={PK} onClick={() => handleAction("DRAW_DECK")}><Layers size={16} className="mr-1.5 inline"/> Draw Deck</button>
                <button className={SEC} onClick={() => handleAction("DRAW_DISCARD")}><RefreshCw size={16} className="mr-1.5 inline"/> Draw Discard</button>
              </>
            ) : (
              <>
                <button className={FOLD} onClick={() => {
                  handleAction("DISCARD", selectedCardIndices?.[0] || 0);
                  setSelectedCardIndices?.([]);
                }}>
                  Discard Selected
                </button>
                <button className="flex-1 h-10 sm:h-11 text-xs font-black uppercase tracking-widest rounded-none bg-[#FFB6CC]/10 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC]/20 transition-all cursor-pointer flex items-center justify-center" onClick={() => handleAction("DECLARE")}>
                  Declare Win
                </button>
              </>
            )}
            <button className="h-10 sm:h-11 border border-[#FFB6CC]/25 text-[#FFB6CC] font-mono text-xs uppercase tracking-wider rounded-none px-3 hover:bg-[#FFB6CC]/10 transition-all cursor-pointer flex items-center justify-center" onClick={() => handleAction("SORT_HAND")}>
              Sort
            </button>
          </div>
        </Wrapper>
      );

    case "BLUFF":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("PLAY_CARDS", { cardIndices: selectedCardIndices || [] })}>
            Play Cards ({selectedCardIndices?.length || 0})
          </button>
          <button className={FOLD} onClick={() => handleAction("CALL_BLUFF")}>
            Call Bluff!
          </button>
        </Wrapper>
      );

    case "WAR":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("BATTLE")}>
            <Zap size={16} className="mr-1.5 inline" /> Battle
          </button>
          <button className={FOLD} onClick={() => handleAction("SURRENDER")}>
            Surrender
          </button>
        </Wrapper>
      );

    case "CALL_BREAK":
      return (
        <Wrapper>
          {gameState.phase === "BIDDING" ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest">Select Tricks Bid (1 - 5):</span>
              <div className="flex w-full gap-1">
                {[1, 2, 3, 4, 5].map((bid) => (
                  <button
                    key={`bid-${bid}`}
                    onClick={() => handleAction("PLACE_BID", bid)}
                    className="flex-1 h-9 bg-[#FFB6CC]/15 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC] hover:text-black font-black text-xs transition-all cursor-pointer"
                  >
                    Bid {bid}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", selectedCardIndices?.[0] ?? 0)}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "SATTE_PE_SATTA":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_CARD", selectedCardIndices?.[0] ?? 0)}>
            <Zap size={16} className="mr-1.5 inline" /> Play Card
          </button>
          <button className={SEC} onClick={() => handleAction("PASS")}>
            Pass Turn
          </button>
        </Wrapper>
      );

    case "TEEN_DO_PAANCH":
      return (
        <Wrapper>
          {!gameState.trumpSuit ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest">Select Trump Suit:</span>
              <div className="flex w-full gap-1">
                {["hearts", "spades", "diamonds", "clubs"].map((s) => (
                  <button
                    key={`trump-${s}`}
                    onClick={() => handleAction("SET_TRUMP", { suit: s })}
                    className="flex-1 h-9 bg-[#FFB6CC]/15 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC] hover:text-black font-black text-xs uppercase transition-all cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "BRIDGE":
      return (
        <Wrapper>
          {gameState.phase === "BIDDING" || gameState.phase === "AUCTION" ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest">Set Contract Bid:</span>
              <div className="flex w-full gap-1">
                {[{ level: 1, suit: "spades" }, { level: 2, suit: "hearts" }, { level: 3, suit: "NT" }].map((b) => (
                  <button
                    key={`bridge-${b.level}-${b.suit}`}
                    onClick={() => handleAction("BID", b)}
                    className="flex-1 h-9 bg-[#FFB6CC]/15 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC] hover:text-black font-black text-xs uppercase transition-all cursor-pointer"
                  >
                    {b.level} {b.suit}
                  </button>
                ))}
                <button
                  onClick={() => handleAction("BID", { type: "PASS" })}
                  className="flex-1 h-9 bg-[#d1485a]/20 border border-[#d1485a]/40 text-white font-black text-xs uppercase transition-all cursor-pointer"
                >
                  Pass
                </button>
              </div>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "TWENTY_EIGHT":
      return (
        <Wrapper>
          {gameState.phase === "BIDDING" ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest">Bid 14 - 28 Points:</span>
              <div className="flex w-full gap-1">
                {[14, 16, 18, 20].map((b) => (
                  <button
                    key={`bid28-${b}`}
                    onClick={() => handleAction("BID", b)}
                    className="flex-1 h-9 bg-[#FFB6CC]/15 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC] hover:text-black font-black text-xs transition-all cursor-pointer"
                  >
                    {b} Pts
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex w-full gap-2">
              <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
                <Zap size={16} className="mr-1.5 inline" /> Play Card
              </button>
              <button className={SEC} onClick={() => handleAction("REVEAL_TRUMP")}>
                <Eye size={16} className="mr-1.5 inline" /> Reveal Trump
              </button>
            </div>
          )}
        </Wrapper>
      );

    case "HEARTS":
      return (
        <Wrapper>
          {gameState.phase === "PASSING" ? (
            <button className={PK2} onClick={() => handleAction("PASS_CARDS", { cardIndices: selectedCardIndices || [0, 1, 2] })}>
              <Shuffle size={16} className="mr-1.5 inline" /> Pass Selected 3 Cards
            </button>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "CASINO":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("PAIR", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
            Capture / Pair
          </button>
          <button className={SEC} onClick={() => handleAction("TRAIL", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
            Trail Card
          </button>
        </Wrapper>
      );

    case "CRIBBAGE":
      return (
        <Wrapper>
          {gameState.phase === "DISCARDING" ? (
            <button className={PK2} onClick={() => handleAction("DISCARD_TO_CRIB", { cardIndices: selectedCardIndices || [0, 1] })}>
              Toss 2 to Crib
            </button>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_PEG", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Peg Card
            </button>
          )}
        </Wrapper>
      );

    case "BIG_TWO":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_COMBINATION", { cardIndices: selectedCardIndices || [0] })}>
            <Zap size={16} className="mr-1.5 inline" /> Play Cards ({selectedCardIndices?.length || 1})
          </button>
          <button className={SEC} onClick={() => handleAction("PASS")}>
            Pass Turn
          </button>
        </Wrapper>
      );

    case "SIXTY_SIX":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
            <Zap size={16} className="mr-1.5 inline" /> Play Card
          </button>
          <button className={SEC} onClick={() => handleAction("DECLARE_MARRIAGE", { suit: "hearts" })}>
            Marriage (20/40)
          </button>
        </Wrapper>
      );

    case "SPITE_AND_MALICE":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("PLAY_TO_CENTER", { cardIndex: selectedCardIndices?.[0] ?? 0, stackIndex: 0 })}>
            Play to Center
          </button>
          <button className={SEC} onClick={() => handleAction("DISCARD_TO_SIDE", { cardIndex: selectedCardIndices?.[0] ?? 0, sideIndex: 0 })}>
            Discard Side
          </button>
        </Wrapper>
      );

    case "CANASTA":
      return (
        <Wrapper>
          {gameState.phase === "DRAWING" ? (
            <div className="flex w-full gap-2">
              <button className={PK} onClick={() => handleAction("DRAW_STOCK")}>Draw Stock</button>
              <button className={SEC} onClick={() => handleAction("TAKE_DISCARD_PILE")}>Take Discard</button>
            </div>
          ) : (
            <div className="flex w-full gap-2">
              <button className={PK2} onClick={() => handleAction("MELD_CARDS", { cardIndices: selectedCardIndices || [0, 1, 2] })}>Meld Cards</button>
              <button className={FOLD} onClick={() => handleAction("DISCARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>Discard</button>
            </div>
          )}
        </Wrapper>
      );

    case "EUCHRE":
      return (
        <Wrapper>
          {gameState.phase === "ORDERING" ? (
            <div className="flex w-full gap-2">
              <button className={PK2} onClick={() => handleAction("ORDER_UP", { suit: "spades" })}>Order Up Spades</button>
              <button className={SEC} onClick={() => handleAction("PASS_BID")}>Pass</button>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "GIN_RUMMY":
      return (
        <Wrapper>
          {gameState.phase === "DRAWING" ? (
            <div className="flex w-full gap-2">
              <button className={PK} onClick={() => handleAction("DRAW_STOCK")}>Draw Stock</button>
              <button className={SEC} onClick={() => handleAction("DRAW_DISCARD")}>Draw Discard</button>
            </div>
          ) : (
            <div className="flex w-full gap-2">
              <button className={FOLD} onClick={() => handleAction("DISCARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>Discard</button>
              <button className={PK} onClick={() => handleAction("KNOCK")}>Knock / Gin!</button>
            </div>
          )}
        </Wrapper>
      );

    default:
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_CARD", selectedCardIndices?.[0] ?? 0)}>
            <Zap size={16} className="mr-1.5 inline" /> Play Turn
          </button>
        </Wrapper>
      );
  }
}