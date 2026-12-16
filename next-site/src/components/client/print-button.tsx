"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d6cf] bg-white px-3 py-1.5 text-[#33333a] hover:border-[#a1a1a9]"
    >
      <Printer size={14} aria-hidden="true" />
      Print
    </button>
  );
}
