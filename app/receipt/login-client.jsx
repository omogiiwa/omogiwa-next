"use client";
import { useState } from "react";

export default function ReceiptLogin() {
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  async function submit(e) {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const response=await fetch("/api/receipt/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username,password})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error || "Sign-in failed.");
      window.location.reload();
    } catch(err) { setError(err.message); setLoading(false); }
  }
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#f3f4f6",padding:20,fontFamily:"Arial,sans-serif",color:"#171717"}}>
    <form onSubmit={submit} style={{width:"100%",maxWidth:380,background:"white",padding:26,borderRadius:16,boxShadow:"0 8px 30px #0000000a"}}>
      <h1 style={{fontSize:25,marginTop:0}}>Receipt Studio</h1><p style={{color:"#666",fontSize:14}}>Sign in with the username and password provided by your administrator.</p>
      <label style={{display:"block",marginTop:18,fontSize:14}}>Username<input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} required style={{boxSizing:"border-box",display:"block",width:"100%",padding:12,marginTop:6,border:"1px solid #ccc",borderRadius:8,fontSize:16}} /></label>
      <label style={{display:"block",marginTop:14,fontSize:14}}>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required style={{boxSizing:"border-box",display:"block",width:"100%",padding:12,marginTop:6,border:"1px solid #ccc",borderRadius:8,fontSize:16}} /></label>
      {error&&<p role="alert" style={{color:"#b91c1c",fontSize:13}}>{error}</p>}
      <button disabled={loading} style={{width:"100%",padding:13,marginTop:18,border:0,borderRadius:8,background:"#222",color:"white",fontWeight:700}}>{loading?"Signing in…":"Sign in"}</button>
    </form>
  </main>;
}
