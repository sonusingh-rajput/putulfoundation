"use client";
import { useState } from "react";
import { donation as d } from "@/data";

export default function BankCard() {
  const [copiedKey, setCopiedKey] = useState("");
  const rows = [
    ["Account Name", d.accountName],
    ["Bank Name", d.bankName],
    ["Account Number", d.accountNumber],
    ["IFSC Code", d.ifsc],
  ];

  async function copyValue(label, value) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(""), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="bg-white border border-[#EEDFC8] border-t-[5px] border-t-gold rounded-2xl p-6 md:p-8 shadow-sm">
      <h3 className="font-serif text-xl font-bold text-maroon mb-2">Bank Transfer Details</h3>
      <p className="text-sm text-[#6E5D53] mb-5">
        Your donation goes directly to our registered bank account and qualifies for 80-G tax
        exemption.
      </p>
      <dl className="divide-y divide-[#EEDFC8]">
        {rows.map(([k, v]) => (
          <div key={k} className="py-3 flex items-center justify-between gap-4">
            <dt className="text-sm text-[#6E5D53]">{k}</dt>
            <dd className="font-semibold text-ink flex items-center gap-2.5 text-right break-all">
              <span>{v || "Coming soon"}</span>
              {v && (k === "Account Number" || k === "IFSC Code") && (
                <button
                  type="button"
                  onClick={() => copyValue(k, v)}
                  className="rounded-md bg-sand hover:bg-gold text-maroon border border-[#D9C6AA] px-2.5 py-0.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copiedKey === k ? "Copied!" : "Copy"}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
