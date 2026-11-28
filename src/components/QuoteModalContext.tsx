"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface QuoteModalContextValue {
  isOpen: boolean;
  defaultService: string;
  openQuoteModal: (service?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function QuoteModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  const openQuoteModal = useCallback((service = "") => {
    setDefaultService(service);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteModalContext.Provider
      value={{ isOpen, defaultService, openQuoteModal, closeQuoteModal }}
    >
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used inside QuoteModalProvider");
  }
  return ctx;
}
