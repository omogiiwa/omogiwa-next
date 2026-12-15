'use client';

import { useEffect } from 'react';

export default function ReceiptPage() {
  useEffect(() => {
    // ----- Watermark -----
    var w = document.getElementById('wm'), h = '';
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 5; c++) {
        h += '<span style="left:' + (c * 24 + (r % 2 ? 12 : 0)) + '%;top:' + (r * 12) + '%">OPay</span>';
      }
    }
    if (w) w.innerHTML = h;

    // ----- Elements -----
    var loginContainer = document.getElementById('loginContainer');
    var formContainer = document.getElementById('formContainer');
    var receiptPage = document.getElementById('receiptPage');
    var backBtn = document.getElementById('backBtn');
    var loginError = document.getElementById('loginError');

    // ----- On page load: check if already authenticated -----
    fetch('/api/verify', { credentials: 'same-origin' })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.authenticated) {
          loginContainer.style.display = 'none';
          formContainer.style.display = 'block';
        }
      })
      .catch(function () { /* stay on login */ });

    // ----- Login -----
    document.getElementById('loginBtn').addEventListener('click', function () {
      var username = document.getElementById('inputUsername').value.trim();
      var password = document.getElementById('inputPassword').value;

      if (!username || !password) {
        loginError.textContent = 'Please enter username and password.';
        loginError.style.display = 'block';
        return;
      }

      fetch('/api/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username, password: password })
      })
        .then(function (res) {
          if (!res.ok) throw new Error('login failed');
          return res.json();
        })
        .then(function (data) {
          if (data.success) {
            loginError.style.display = 'none';
            loginContainer.style.display = 'none';
            formContainer.style.display = 'block';
            window.scrollTo(0, 0);
          } else {
            loginError.textContent = 'Invalid username or password.';
            loginError.style.display = 'block';
          }
        })
        .catch(function () {
          loginError.textContent = 'Invalid username or password.';
          loginError.style.display = 'block';
        });
    });

    // Allow Enter key to submit login
    document.getElementById('inputPassword').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('loginBtn').click();
    });

    // ----- Generate receipt -----
    document.getElementById('generateBtn').addEventListener('click', function () {
      var amountVal = document.getElementById('inputAmount').value.trim() || '9,000.00';
      var rName = document.getElementById('inputRecipientName').value.trim() || 'AKERELE TEMIDIRE OPEYEMI';
      var rBank = document.getElementById('inputRecipientBank').value.trim() || 'First Bank Of Nigeria';
      var rAccount = document.getElementById('inputRecipientAccount').value.trim() || '3241512688';
      var sName = document.getElementById('inputSenderName').value.trim() || 'OMOGBOLAHAN GIWA';

      var formattedAmount = amountVal;
      if (!formattedAmount.startsWith('₦')) formattedAmount = '₦' + formattedAmount;
      if (!formattedAmount.includes('.')) formattedAmount += '.00';

      var bankAccountLine = rBank + ' | ' + rAccount;

      var now = new Date();
      var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      var month = monthNames[now.getMonth()];
      var day = now.getDate();
      var suffix = 'th';
      if (day === 1 || day === 21 || day === 31) suffix = 'st';
      else if (day === 2 || day === 22) suffix = 'nd';
      else if (day === 3 || day === 23) suffix = 'rd';
      var year = now.getFullYear();
      var hours = now.getHours();
      var minutes = now.getMinutes();
      var seconds = now.getSeconds();
      var ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12; hours = hours ? hours : 12;
      hours = hours < 10 ? '0' + hours : hours;
      minutes = minutes < 10 ? '0' + minutes : minutes;
      seconds = seconds < 10 ? '0' + seconds : seconds;
      var formattedDate = month + ' ' + day + suffix + ', ' + year + ' ' + hours + ':' + minutes + ':' + seconds + ' ' + ampm;

      document.getElementById('displayAmount').textContent = formattedAmount;
      document.getElementById('displayRecipientName').textContent = rName;
      document.getElementById('displayRecipientBank').textContent = bankAccountLine;
      document.getElementById('displaySenderName').textContent = sName;
      document.getElementById('datetime-display').textContent = formattedDate;

      formContainer.style.display = 'none';
      receiptPage.style.display = 'block';
      backBtn.style.display = 'block';
      window.scrollTo(0, 0);
    });

    // ----- Back button -----
    backBtn.addEventListener('click', function () {
      receiptPage.style.display = 'none';
      backBtn.style.display = 'none';
      formContainer.style.display = 'block';
      window.scrollTo(0, 0);
    });
  }, []);

  return (
    <>
      <style>{`
:root{--bg:#1b1b1b;--card:#2b2b2b;--green:#5ecba1;--grey:#a3a3a3;--white:#f2f2f2;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme: dark){:root{--bg:#1b1b1b}}
html,body{margin:0;background:var(--bg);min-height:100%}
body{display:flex;justify-content:center;font-family:"Helvetica Neue",Roboto,Arial,sans-serif;flex-direction:column;align-items:center;padding:20px 0}

/* ---------- Shared form styles ---------- */
.form-container{width:min(100%,500px);background:var(--card);border-radius:16px;padding:28px 24px;margin:20px 16px;box-shadow:0 8px 30px rgba(0,0,0,0.4);border:1px solid #3a3a3a}
.form-container h2{color:var(--white);font-size:1.4rem;margin:0 0 20px 0;font-weight:600;letter-spacing:-0.02em}
.form-group{margin-bottom:16px;display:flex;flex-direction:column;gap:6px}
.form-group label{color:var(--grey);font-size:0.85rem;font-weight:500;letter-spacing:0.02em}
.form-group input{background:#1b1b1b;border:1px solid #444;border-radius:10px;padding:12px 14px;color:var(--white);font-size:0.95rem;font-family:"Helvetica Neue",Roboto,Arial,sans-serif;outline:none;transition:border-color 0.2s}
.form-group input::placeholder{color:#666;font-weight:400}
.form-group input:focus{border-color:var(--green);box-shadow:0 0 0 2px rgba(94,203,161,0.15)}
.generate-btn{width:100%;padding:14px;margin-top:8px;background:var(--green);color:#0d1f19;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;letter-spacing:0.02em;transition:transform 0.15s,opacity 0.15s}
.generate-btn:hover{opacity:0.9}
.generate-btn:active{transform:scale(0.98)}
.back-btn{width:100%;padding:10px;margin-top:10px;background:transparent;color:var(--grey);border:1px solid #444;border-radius:10px;font-size:0.85rem;cursor:pointer;font-weight:500}
.back-btn:hover{color:var(--white);border-color:#666}
.error-msg{color:#ff6b6b;font-size:0.85rem;margin-top:10px;display:none;text-align:center}

/* ---------- Receipt styles ---------- */
.page{position:relative;width:min(100%,828px);aspect-ratio:828/1017;background:var(--bg);container-type:inline-size;overflow:hidden}
.card{position:absolute;left:4.6%;right:4.6%;top:0;bottom:1.2%;background:var(--card);border-radius:0 0 3cqw 3cqw;overflow:hidden}
.card::before,.card::after{content:"";position:absolute;left:0;right:0;height:3.2cqw;background:radial-gradient(circle at 50% 50%,var(--bg) 0,var(--bg) 1.45cqw,transparent 1.5cqw) 0 0/4.35cqw 3.2cqw repeat-x;z-index:3}
.card::before{top:-1.6cqw}
.card::after{bottom:-1.6cqw}
.wm{position:absolute;inset:-20%;z-index:0;pointer-events:none}
.wm span{position:absolute;font-weight:700;font-size:6cqw;color:#fff;opacity:.05;transform:rotate(-14deg);white-space:nowrap}
.t{position:absolute;margin:0;transform:translateY(-50%);white-space:nowrap;z-index:2;line-height:1}
.l{left:7.85%;color:var(--grey);font-size:2.9cqw}
.r{right:8%;color:var(--white);font-size:2.9cqw;text-align:right}
.c{left:0;right:0;text-align:center}
.dash{position:absolute;left:7.85%;right:7.85%;border-top:.25cqw dashed #5a5a5a;z-index:2}
.logo{left:9%;top:7.6%;display:flex;align-items:center;color:#8d8d8d;font-weight:700;font-size:7.2cqw;letter-spacing:-.02em}
.logo i{display:inline-block;width:5.3cqw;height:5.3cqw;border:1.25cqw solid #8d8d8d;border-radius:50%;margin-right:1.2cqw;box-sizing:border-box;border-right-color:#8d8d8d}
.foot{position:absolute;left:9.06%;width:80%;top:82.7%;margin:0;color:#d6d6d6;font-size:2.9cqw;line-height:3.6cqw;z-index:2;opacity:.92}
      `}</style>

      {/* ============ LOGIN GATE ============ */}
      <div className="form-container" id="loginContainer">
        <h2>🔒 Sign In</h2>
        <div className="form-group">
          <label htmlFor="inputUsername">Username</label>
          <input type="text" id="inputUsername" placeholder="Enter username" autoComplete="username" />
        </div>
        <div className="form-group">
          <label htmlFor="inputPassword">Password</label>
          <input type="password" id="inputPassword" placeholder="Enter password" autoComplete="current-password" />
        </div>
        <button className="generate-btn" id="loginBtn">Sign In</button>
        <p className="error-msg" id="loginError">Invalid username or password.</p>
      </div>

      {/* ============ DATA FORM (hidden initially) ============ */}
      <div className="form-container" id="formContainer" style={{ display: 'none' }}>
        <h2>Generate Receipt</h2>
        <div className="form-group">
          <label htmlFor="inputAmount">Amount (₦)</label>
          <input type="text" id="inputAmount" placeholder="e.g. 10,000.00" autoComplete="off" />
        </div>
        <div className="form-group">
          <label htmlFor="inputRecipientName">Recipient Name</label>
          <input type="text" id="inputRecipientName" placeholder="e.g. ANY NAME" autoComplete="off" />
        </div>
        <div className="form-group">
          <label htmlFor="inputRecipientBank">Recipient Bank</label>
          <input type="text" id="inputRecipientBank" placeholder="e.g. First Bank Of Nigeria" autoComplete="off" />
        </div>
        <div className="form-group">
          <label htmlFor="inputRecipientAccount">Recipient Account Number</label>
          <input type="text" id="inputRecipientAccount" placeholder="e.g. 1234567890" autoComplete="off" inputMode="numeric" />
        </div>
        <div className="form-group">
          <label htmlFor="inputSenderName">Sender Name</label>
          <input type="text" id="inputSenderName" placeholder="e.g. YOUR NAME" autoComplete="off" />
        </div>
        <button className="generate-btn" id="generateBtn">Generate Receipt</button>
      </div>

      {/* ============ RECEIPT (hidden initially) ============ */}
      <div className="page" id="receiptPage" style={{ display: 'none' }}>
        <div className="card">
          <div className="wm" id="wm"></div>
        </div>

        <div className="t logo"><i></i>Pay</div>
        <p className="t r" style={{ top: '7.8%', fontSize: '3.4cqw' }}>Transaction Receipt</p>

        <p className="t c" style={{ top: '19%', color: 'var(--green)', fontSize: '6.9cqw', fontWeight: 600 }} id="displayAmount">₦0.00</p>
        <p className="t c" style={{ top: '26.1%', color: 'var(--white)', fontSize: '3.9cqw' }}>Successful</p>
        <p className="t c" style={{ top: '32.3%', color: 'var(--grey)', fontSize: '2.7cqw' }} id="datetime-display"></p>

        <div className="dash" style={{ top: '40.4%' }}></div>

        <p className="t l" style={{ top: '45.8%' }}>Recipient Details</p>
        <p className="t r" style={{ top: '45.8%', fontWeight: 500 }} id="displayRecipientName">-</p>
        <p className="t r" style={{ top: '49.8%' }} id="displayRecipientBank">-</p>

        <p className="t l" style={{ top: '56.4%' }}>Sender Details</p>
        <p className="t r" style={{ top: '56.4%', fontWeight: 500 }} id="displaySenderName">-</p>
        <p className="t r" style={{ top: '60.4%' }}>OPay | 704****806</p>

        <p className="t l" style={{ top: '67%' }}>Transaction No.</p>
        <p className="t r" style={{ top: '67%' }}>261014020100286859186674</p>

        <p className="t l" style={{ top: '73.6%' }}>Session ID</p>
        <p className="t r" style={{ top: '73.6%' }}>100004261014105059174232117155</p>

        <div className="dash" style={{ top: '79%' }}></div>

        <p className="foot">Enjoy a better life with OPay. Get free transfers, withdrawals, bill payments, instant loans, and good annual interest On your savings. OPay is licensed by the Central Bank of Nigeria and insured by the NDIC.</p>
      </div>

      <button className="back-btn" id="backBtn" style={{ display: 'none', width: 'min(100%,500px)', margin: '10px 16px 20px' }}>← Edit Details</button>
    </>
  );
}