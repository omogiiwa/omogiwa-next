"use client";

import { useEffect, useRef, useState } from "react";

const INACTIVITY_LIMIT = 30 * 60 * 1000;
const TOUCH_INTERVAL = 60 * 1000;

export default function ReceiptClient({ username }) {
  const [form, setForm] = useState({ amount: "", recipient: "", bank: "", sender: "" });
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const lastActivityRef = useRef(Date.now());
  const lastTouchRef = useRef(0);
  const timerRef = useRef(null);
  const loggingOutRef = useRef(false);

  async function logout(expired = false) {
    if (loggingOutRef.current) return;
    loggingOutRef.current = true;
    setBusy(true);
    try { await fetch("/api/receipt/logout", { method: "POST", cache: "no-store" }); }
    finally {
      if (expired) sessionStorage.setItem("receipt_session_expired", "1");
      window.location.replace("/receipt");
    }
  }

  useEffect(() => {
    const scheduleExpiry = () => {
      clearTimeout(timerRef.current);
      const remaining = INACTIVITY_LIMIT - (Date.now() - lastActivityRef.current);
      if (remaining <= 0) {
        logout(true);
        return;
      }
      timerRef.current = setTimeout(() => logout(true), remaining);
    };

    const recordActivity = () => {
      if (Date.now() - lastActivityRef.current >= INACTIVITY_LIMIT) {
        logout(true);
        return;
      }
      lastActivityRef.current = Date.now();
      scheduleExpiry();
      if (Date.now() - lastTouchRef.current >= TOUCH_INTERVAL) {
        lastTouchRef.current = Date.now();
        fetch("/api/receipt/touch", { method: "POST", cache: "no-store" }).catch(() => {});
      }
    };

    const events = ["pointerdown", "keydown", "touchstart", "scroll", "click"];
    events.forEach(event => window.addEventListener(event, recordActivity, { passive: true }));
    document.addEventListener("visibilitychange", recordActivity);
    scheduleExpiry();

    return () => {
      clearTimeout(timerRef.current);
      events.forEach(event => window.removeEventListener(event, recordActivity));
      document.removeEventListener("visibilitychange", recordActivity);
    };
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("receipt_session_expired") === "1") {
      sessionStorage.removeItem("receipt_session_expired");
      window.dispatchEvent(new CustomEvent("receipt-session-expired"));
    }
  }, []);

  function update(key, value) { setForm(current => ({ ...current, [key]: value })); }

  return <main style={{ minHeight: "100vh", background: "#f3f4f6", color: "#171717", padding: "28px 16px", fontFamily: "Arial,sans-serif" }}>
    <div style={{ maxWidth: 620, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div><strong>Receipt Studio</strong><div style={{ color: "#666", fontSize: 13 }}>Signed in as {username}</div><div style={{ color: "#777", fontSize: 12 }}>Automatically signs out after 30 minutes of inactivity.</div></div>
        <button onClick={() => logout(false)} disabled={busy} style={{ padding: "9px 14px", border: "1px solid #ccc", borderRadius: 8, background: "white" }}>Sign out</button>
      </header>
      {!preview ? <section style={{ background: "white", borderRadius: 16, padding: 22, boxShadow: "0 8px 30px #0000000a" }}>
        <div style={{ background: "#fff4d6", color: "#7a4d00", padding: 12, borderRadius: 8, marginBottom: 18, fontSize: 13, fontWeight: 700 }}>SAMPLE DOCUMENT ONLY — NOT A PAYMENT CONFIRMATION</div>
        <h1 style={{ fontSize: 24, margin: "0 0 18px" }}>Create a sample receipt</h1>
        { [["amount","Amount (₦)","e.g. 10,000.00"],["recipient","Recipient / Customer","Name"],["bank","Institution / Description","Optional"],["sender","Prepared by","Name"]].map(([key,label,placeholder]) => <label key={key} style={{ display: "block", marginBottom: 14, fontSize: 14, fontWeight: 600 }}>{label}<input value={form[key]} onChange={e=>update(key,e.target.value)} placeholder={placeholder} style={{ display: "block", boxSizing: "border-box", width: "100%", marginTop: 6, padding: 12, border: "1px solid #d4d4d4", borderRadius: 8, fontSize: 16 }} /></label>)}
        <button onClick={()=>setPreview(true)} style={{ width: "100%", padding: 14, border: 0, borderRadius: 9, background: "#222", color: "white", fontWeight: 700 }}>Preview sample</button>
      </section> : <section id="sample-document" style={{ background: "white", padding: 26, borderRadius: 12, boxShadow: "0 8px 30px #0000000a" }}>
        <div style={{ textAlign: "center", border: "3px solid #b45309", color: "#b45309", padding: 10, fontWeight: 900, letterSpacing: 2, marginBottom: 24 }}>SAMPLE • NOT VALID FOR PAYMENT</div>
        <h1 style={{ textAlign: "center", fontSize: 24 }}>Sample Receipt</h1>
        <h2 style={{ textAlign: "center", fontSize: 28 }}>{form.amount || "—"}</h2>
        <p><b>Recipient / Customer:</b> {form.recipient || "—"}</p><p><b>Institution / Description:</b> {form.bank || "—"}</p><p><b>Prepared by:</b> {form.sender || "—"}</p>
        <p><b>Created:</b> {new Date().toLocaleString()}</p>
        <p style={{ textAlign: "center", color: "#b45309", fontWeight: 900, marginTop: 30 }}>SAMPLE ONLY — NO FUNDS WERE TRANSFERRED</p>
        <button onClick={()=>window.print()} style={{ padding: 12, marginRight: 8, border: 0, borderRadius: 8, background: "#222", color: "white" }}>Print sample</button>
        <button onClick={()=>setPreview(false)} style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8, background: "white" }}>Edit</button>
      </section>}
    </div>
  </main>;
}
