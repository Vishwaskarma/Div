"use client";

import { createContext, useContext, useMemo, useState, useCallback } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [selectedHelmet, setSelectedHelmet] = useState(null);

  const openEnquiry = useCallback((helmet = null) => {
    setSelectedHelmet(helmet);
    setOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openEnquiry, closeEnquiry }), [openEnquiry, closeEnquiry]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal open={open} onClose={closeEnquiry} selectedHelmet={selectedHelmet} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return ctx;
}
