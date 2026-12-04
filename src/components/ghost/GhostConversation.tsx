"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ChatMessage, PortfolioLink } from "@/data/ghostNotes";

type Visit = { stops: PortfolioLink[]; index: number; from: string };

interface Conversation {
  messages: ChatMessage[];
  setMessages: Dispatch<SetStateAction<ChatMessage[]>>;
  pending: { current: AbortController | null };
  thinking: boolean;
  error: string;
  setError: Dispatch<SetStateAction<string>>;
  setThinking: Dispatch<SetStateAction<boolean>>;
  visit: Visit | null;
  startVisit: (stops: PortfolioLink[]) => void;
  nextStop: () => void;
  endVisit: (returnToChat?: boolean) => void;
  reset: () => void;
}

const GhostConversation = createContext<Conversation | null>(null);

export function GhostConversationProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef<AbortController | null>(null);
  const [visit, setVisit] = useState<Visit | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const previousPath = useRef(pathname);
  const resumeHome = useRef(false);

  const reset = useCallback(() => {
    pending.current?.abort();
    pending.current = null;
    setThinking(false);
    setError("");
    setMessages([]);
    setVisit(null);
  }, []);

  useLayoutEffect(() => {
    if (pathname === "/" && previousPath.current !== "/" && !resumeHome.current) reset();
    resumeHome.current = false;
    previousPath.current = pathname;
  }, [pathname, reset]);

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
    if (returnToChat && visit) {
      resumeHome.current = visit.from === "/";
      router.push(visit.from + "#pip");
    }
  }

  return (
    <GhostConversation.Provider value={{ messages, setMessages, pending, thinking, setThinking, error, setError, visit, startVisit, nextStop, endVisit, reset }}>
      {children}
    </GhostConversation.Provider>
  );
}

export function useGhostConversation() {
  const conversation = useContext(GhostConversation);
  if (!conversation) throw new Error("GhostConversationProvider is missing");
  return conversation;
}
