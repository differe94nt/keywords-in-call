// Encrypt teacher-only HTML fragments into one password-protected page.
// Usage:  node tools/lock-page.mjs <out.html> <fragment1.html> [fragment2.html ...]
// The password is read from the environment variable LOCK_PASSWORD (never commit it).
// The fragments (in private/, git-ignored) are encrypted with AES-256-GCM using a key
// derived from the password with PBKDF2-SHA256 (600,000 iterations); only the ciphertext is published.
import { readFileSync, writeFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";

const [out, ...frags] = process.argv.slice(2);
const pw = process.env.LOCK_PASSWORD;
if (!out || !frags.length || !pw) { console.error("usage: LOCK_PASSWORD=... node tools/lock-page.mjs out.html frag.html ..."); process.exit(1); }

const plain = frags.map(f => readFileSync(f, "utf8")).join("\n<hr>\n");
const enc = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const ITER = 600000;
const base = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(plain)));
const b64 = u => Buffer.from(u).toString("base64");

const html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Teacher notes · locked</title>
<style>
:root{--bg:#faf3e0;--card:#fffdf6;--ink:#2b2a1f;--muted:#6b6a55;--line:#e3dcc6;--accent:#3d5a2a}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#2a2513;--card:#33301c;--ink:#f0ead2;--muted:#bdb69a;--line:#4a4528;--accent:#c9d98f}}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 system-ui,-apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 16px 60px}
.who{font-weight:700}.who span{display:block;font-weight:400;color:var(--muted);font-size:.85rem}
.box{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 20px;margin-top:18px}
input{font:inherit;padding:.5rem .7rem;border:1px solid var(--line);border-radius:8px;width:min(260px,100%);background:var(--card);color:var(--ink)}
button{font:inherit;padding:.5rem 1rem;border-radius:999px;border:1px solid var(--accent);background:var(--accent);color:var(--card);cursor:pointer;margin-left:.4rem}
.err{color:#b0412a;min-height:1.4em}
h2{margin:.2rem 0 .6rem}h3{margin:1.6rem 0 .4rem;color:var(--accent)}
.lead{color:var(--muted)}.note{background:var(--bg);border:1px dashed var(--line);border-radius:10px;padding:10px 14px}
ol.q li{margin:.8rem 0}.r,.o{font-size:.85rem;color:var(--muted);font-weight:600}
table{border-collapse:collapse;width:100%;font-size:.9rem}td,th{border:1px solid var(--line);padding:6px 8px;text-align:left}
hr{border:0;border-top:2px solid var(--line);margin:2.4rem 0}
@media print{#lock{display:none}}
</style></head><body><main>
<div class="who">王伯雅 Po-Ya Angela Wang<span>英語數位教材與教學 · Teacher only 教師專用</span></div>
<div class="box" id="lock"><p>This page is for the teacher. Enter the password. 本頁為教師專用，請輸入密碼。</p>
<form id="f"><input id="pw" type="password" autocomplete="current-password" placeholder="Password 密碼"><button>Open 開啟</button></form><p class="err" id="err"></p></div>
<div class="box" id="out" hidden></div>
</main>
<script>
const D={salt:"${b64(salt)}",iv:"${b64(iv)}",ct:"${b64(ct)}",it:${ITER}};
const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
document.getElementById("f").onsubmit=async e=>{e.preventDefault();const err=document.getElementById("err");err.textContent="…";
 try{const b=await crypto.subtle.importKey("raw",new TextEncoder().encode(document.getElementById("pw").value),"PBKDF2",false,["deriveKey"]);
  const k=await crypto.subtle.deriveKey({name:"PBKDF2",salt:u(D.salt),iterations:D.it,hash:"SHA-256"},b,{name:"AES-GCM",length:256},false,["decrypt"]);
  const p=await crypto.subtle.decrypt({name:"AES-GCM",iv:u(D.iv)},k,u(D.ct));
  const o=document.getElementById("out");o.innerHTML=new TextDecoder().decode(p);o.hidden=false;document.getElementById("lock").hidden=true;
 }catch(x){err.textContent="Wrong password. 密碼錯誤。"}};
</script></body></html>`;
writeFileSync(out, html);
console.log("wrote", out, plain.length, "chars encrypted");
