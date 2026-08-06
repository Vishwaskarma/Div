"use client";

import { useEnquiry } from "@/contexts/EnquiryContext";

export default function EnquireButton({ helmet, className, children }) {
  const { openEnquiry } = useEnquiry();
  return (
    <button onClick={() => openEnquiry(helmet)} className={className}>
      {children}
    </button>
  );
}
