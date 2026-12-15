"use client";
import { openLeadForm } from "@/lib/lead";

/** A button that opens the lead popup. Lets server components add a "talk to us" button. */
export default function LeadButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={openLeadForm} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
