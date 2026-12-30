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
    <div className="card pad top">
      <h3>Bank Transfer Details</h3>
      <p style={{ marginBottom: "1rem", color: "var(--muted)" }}>
        Your donation goes directly to our registered bank account and qualifies for 80-G tax exemption.
      </p>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>
              <span>{v || "Coming soon"}</span>
              {v && (k === "Account Number" || k === "IFSC Code") && (
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue(k, v)}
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
