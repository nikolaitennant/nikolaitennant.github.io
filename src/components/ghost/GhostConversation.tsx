"use client";

import { createContext, useContext, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ChatMessage, PortfolioLink } from "@/data/ghostNotes";

type Visit = { stops: PortfolioLink[]; index: number; from: string };

interface Conversation {
  messages: ChatMessage[];
  setMessages: Dispatch<SetStateAction<ChatMessage[]>>;
  pending: { current: boolean };
  thinking: boolean;
  setThinking: Dispatch<SetStateAction<boolean>>;
  visit: Visit | null;
  startVisit: (stops: PortfolioLink[]) => void;
  nextStop: () => void;
  endVisit: (returnToChat?: boolean) => void;
}

const GhostConversation = createContext<Conversation | null>(null);

export function GhostConversationProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [thinking, setThinking] = useState(false);
  const pending = useRef(false);
  const [visit, setVisit] = useState<Visit | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  function startVisit(stops: PortfolioLink[]) {
    if (!stops.length) return;
    setVisit({ stops, index: 0, from: pathname });
    router.push(stops[0].href);
  }
  function nextStop() {
    if (!visit || visit.index + 1 >= visit.stops.length) return;
    const index = visit.index + 1;
    setVisit({ ...visit, index });
    router.push(visit.stops[index].href);
  }
  function endVisit(returnToChat = false) {
    setVisit(null);
    if (returnToChat && visit) router.push(visit.from + "#pip");
  }

  return (
    <GhostConversation.Provider value={{ messages, setMessages, pending, thinking, setThinking, visit, startVisit, nextStop, endVisit }}>
      {children}
    </GhostConversation.Provider>
  );
}

export function useGhostConversation() {
  const conversation = useContext(GhostConversation);
  if (!conversation) throw new Error("GhostConversationProvider is missing");
  return conversation;
}
