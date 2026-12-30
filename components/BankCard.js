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
    } catch {}
  }

  return (
    <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[20px] p-6 md:p-8 shadow-[0_10px_28px_rgba(11,37,69,0.06)]">
      <h3 className="text-xl font-bold text-[#5E160D] mb-2">Bank Transfer Details</h3>
      <p className="text-sm text-slate-600 mb-5">
        Your donation goes directly to our registered bank account and qualifies for 80-G tax
        exemption.
      </p>
      <dl className="divide-y divide-slate-100">
        {rows.map(([k, v]) => (
          <div key={k} className="py-3 flex items-center justify-between gap-4">
            <dt className="text-sm text-slate-500">{k}</dt>
            <dd className="font-semibold text-[#5E160D] flex items-center gap-2.5 text-right break-all">
              <span>{v || "Coming soon"}</span>
              {v && (k === "Account Number" || k === "IFSC Code") && (
                <button
                  type="button"
                  onClick={() => copyValue(k, v)}
                  className="rounded-md bg-[#FFEDD5] hover:bg-[#C4161C] text-[#C4161C] hover:text-white px-2.5 py-0.5 text-xs font-bold transition-colors cursor-pointer"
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
