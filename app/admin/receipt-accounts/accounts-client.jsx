"use client";
import { useEffect,useState } from "react";

export default function ReceiptAccountsClient() {
  const [accounts,setAccounts]=useState([]); const [username,setUsername]=useState(""); const [password,setPassword]=useState("");
  const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  async function load(){const r=await fetch("/api/receipt/accounts");const d=await r.json();if(!r.ok)throw new Error(d.error);setAccounts(d.accounts||[]);}
  useEffect(()=>{load().catch(e=>setMessage(e.message));},[]);
  async function create(e){e.preventDefault();setBusy(true);setMessage("");try{const r=await fetch("/api/receipt/accounts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username,password})});const d=await r.json();if(!r.ok)throw new Error(d.error);setMessage("Account created. Give the username and temporary password to its owner securely.");setUsername("");setPassword("");await load();}catch(e){setMessage(e.message);}finally{setBusy(false);}}
  async function change(userId,payload){setBusy(true);setMessage("");try{const r=await fetch("/api/receipt/accounts",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId,...payload})});const d=await r.json();if(!r.ok)throw new Error(d.error);setMessage("Account updated.");await load();}catch(e){setMessage(e.message);}finally{setBusy(false);}}
  async function resetPassword(userId){const next=window.prompt("Enter a new temporary password (at least 12 characters):");if(!next)return;if(next.length<12){setMessage("Password must be at least 12 characters.");return;}await change(userId,{password:next});}
  return <main style={{maxWidth:850,margin:"32px auto",padding:"0 16px",fontFamily:"Arial,sans-serif",color:"#171717"}}>
    <h1>Receipt accounts</h1><p style={{color:"#666"}}>Create and manage accounts for the separate Receipt Studio. Only site administrators can access this page.</p>
    <form onSubmit={create} style={{padding:20,border:"1px solid #ddd",borderRadius:12,margin:"22px 0"}}>
      <h2 style={{fontSize:18}}>Create account</h2>
      <label style={{display:"block",margin:"12px 0"}}>Username<input required minLength={3} maxLength={32} value={username} onChange={e=>setUsername(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:11,marginTop:5}} /></label>
      <label style={{display:"block",margin:"12px 0"}}>Temporary password (12+ characters)<input required minLength={12} type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:11,marginTop:5}} /></label>
      <button disabled={busy} style={{padding:"11px 16px"}}>Create account</button>
    </form>
    {message&&<p role="status">{message}</p>}
    <h2 style={{fontSize:18}}>Existing accounts</h2>
    <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:14}}>
      <thead><tr><th align="left">Username</th><th align="left">Status</th><th align="left">Created</th><th align="left">Actions</th></tr></thead>
      <tbody>{accounts.map(a=><tr key={a.user_id} style={{borderTop:"1px solid #ddd"}}><td style={{padding:"12px 6px"}}>{a.username}</td><td>{a.status}</td><td>{new Date(a.created_at).toLocaleDateString()}</td><td style={{padding:"10px 6px",display:"flex",gap:6,flexWrap:"wrap"}}><button disabled={busy} onClick={()=>change(a.user_id,{status:a.status==="active"?"disabled":"active"})}>{a.status==="active"?"Disable":"Enable"}</button><button disabled={busy} onClick={()=>resetPassword(a.user_id)}>Reset password</button></td></tr>)}</tbody>
    </table></div>
  </main>;
}
