import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {fileURLToPath} from "node:url";
import {db} from "./db.mjs";
import {hashPassword,verifyPassword,isLegacyPasswordHash,LoginRateLimiter,isAllowedOrigin,validateAllowedOrigins} from "./security.mjs";

const __dirname=path.dirname(fileURLToPath(import.meta.url)),publicDir=__dirname,port=Number(process.env.PORT||8787),bind=process.env.BIND||"127.0.0.1";
const email=process.env.METATRUTH_ADMIN_EMAIL,pass=process.env.METATRUTH_ADMIN_PASSWORD;
if(!email||!pass||pass.length<16){console.error("Set METATRUTH_ADMIN_EMAIL and METATRUTH_ADMIN_PASSWORD (minimum 16 characters) before starting the portal.");process.exit(1)}
const roles={viewer:1,reporter:2,auditor:2,investigator:3,judge:4,admin:5,owner:6};
const id=p=>`${p}_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;
const loginLimiter=new LoginRateLimiter({limit:5,windowMs:15*60_000,lockMs:15*60_000});
const sha=s=>crypto.createHash("sha256").update(String(s)).digest("hex");
const now=()=>new Date().toISOString();
const allowedOrigins=new Set((process.env.METATRUTH_ALLOWED_ORIGINS||"").split(",").map(s=>s.trim()).filter(Boolean));
validateAllowedOrigins(allowedOrigins);
const corsFor=q=>{const origin=q.headers.origin;if(!isAllowedOrigin(origin,q.headers.host,allowedOrigins))return null;if(!origin)return {};return {"Access-Control-Allow-Origin":origin,"Vary":"Origin","Access-Control-Allow-Headers":"Content-Type, Authorization","Access-Control-Allow-Methods":"GET,POST,PATCH,DELETE,OPTIONS"};};


function send(r,s,b,t="application/json; charset=utf-8",extra={}){r.writeHead(s,{...(r._cors||{}),...extra,"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Content-Type":t});r.end(typeof b==="string"?b:JSON.stringify(b))}
function body(q){return new Promise((resolve,reject)=>{let d="",bytes=0,done=false;const fail=e=>{if(!done){done=true;reject(e)}};q.on("data",chunk=>{if(done)return;bytes+=chunk.length;if(bytes>65536)return fail(new Error("request_body_too_large"));d+=chunk});q.on("end",()=>{if(done)return;try{const parsed=d?JSON.parse(d):{};done=true;resolve(parsed)}catch(e){fail(e)}});q.on("error",fail)})}
function can(u,r){return u&&roles[u.role]>=roles[r]}
function audit(action,u,payload={}){const p=db.prepare("SELECT hash FROM audit ORDER BY rowid DESC LIMIT 1").get(),ts=now(),h=sha(JSON.stringify({action,userId:u?.id||null,payload,ts,previousHash:p?.hash||null}));db.prepare("INSERT INTO audit VALUES(?,?,?,?,?,?,?)").run(id("aud"),ts,action,u?.id||null,JSON.stringify(payload),p?.hash||null,h)}
function pub(u){return u&&{id:u.id,email:u.email,role:u.role,name:u.name,active:!!u.active,createdAt:u.created_at}}
function token(u){const raw=crypto.randomBytes(32).toString("base64url"),exp=new Date(Date.now()+8*3600000).toISOString();db.prepare("INSERT INTO sessions VALUES(?,?,?,?,?,?)").run(id("ses"),u.id,sha(raw),exp,null,now());return{token:raw,expiresAt:exp}}
function auth(q){const h=q.headers.authorization||"";if(!h.startsWith("Bearer "))return null;const s=db.prepare("SELECT * FROM sessions WHERE token_hash=? AND revoked_at IS NULL AND expires_at>?").get(sha(h.slice(7)),now());return s?pub(db.prepare("SELECT * FROM users WHERE id=? AND active=1").get(s.user_id)):null}

if(!db.prepare("SELECT id FROM users LIMIT 1").get())db.prepare("INSERT INTO users VALUES(?,?,?,?,?,?,?)").run(id("usr"),email,await hashPassword(pass),"owner","MetaTruth Owner",1,now());

const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8"};

http.createServer((q,r)=>{(async()=>{
  r._cors=corsFor(q);
  if(r._cors===null)return send(r,403,{error:"origin_not_allowed"});
  if(q.method==="OPTIONS")return send(r,204,"","text/plain");
  const u=new URL(q.url,`http://${q.headers.host||"localhost"}`);
  if(u.pathname==="/api/health")return send(r,200,{ok:true,version:"0.11.0-alpha",database:"sqlite"});
  
  if(u.pathname==="/api/auth/login"&&q.method==="POST"){
    const b=await body(q),normalizedEmail=String(b.email||"").trim().toLowerCase().slice(0,254),ip=String(q.socket.remoteAddress||"unknown").slice(0,128);
    const keys=["ip:"+ip,"account:"+normalizedEmail],checks=keys.map(key=>loginLimiter.check(key));
    const blocked=checks.find(result=>!result.allowed);
    if(blocked){const seconds=Math.max(1,Math.ceil(blocked.retryAfterMs/1000));return send(r,429,{error:"too_many_attempts",retryAfterSeconds:seconds},"application/json; charset=utf-8",{"Retry-After":String(seconds)})}
    const row=db.prepare("SELECT * FROM users WHERE lower(email)=? AND active=1").get(normalizedEmail);
    const valid=!!row&&await verifyPassword(b.password||"",row.password_hash);
    if(!valid){for(const key of keys)loginLimiter.fail(key);return send(r,401,{error:"invalid_credentials"})}
    for(const key of keys)loginLimiter.clear(key);
    if(isLegacyPasswordHash(row.password_hash)){const upgraded=await hashPassword(b.password);db.prepare("UPDATE users SET password_hash=? WHERE id=?").run(upgraded,row.id);row.password_hash=upgraded;audit("PASSWORD_HASH_UPGRADED",pub(row),{algorithm:"scrypt-random-salt"})}
    const usr=pub(row),s=token(usr);audit("LOGIN_SUCCESS",usr,{});return send(r,200,{...s,user:usr})
  }
  
  const usr=auth(q);
  if(u.pathname==="/api/auth/me")return usr?send(r,200,usr):send(r,401,{error:"unauthorized"});
  
  if(u.pathname==="/api/cases"&&q.method==="GET"){if(!can(usr,"viewer"))return send(r,401,{error:"unauthorized"});return send(r,200,db.prepare("SELECT * FROM cases ORDER BY created_at DESC").all())}
  
  if(u.pathname==="/api/cases"&&q.method==="POST"){
    if(!can(usr,"investigator"))return send(r,403,{error:"forbidden"});
    const b=await body(q),c={id:id("case"),title:b.title||b.query||"Untitled",query:b.query||b.title||"",case_type:b.caseType||"general",priority:b.priority||"medium",status:"OPEN",created_by:usr.id,created_at:now(),updated_at:now()};
    db.prepare("INSERT INTO cases(id,title,query,case_type,priority,status,created_by,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").run(c.id,c.title,c.query,c.case_type,c.priority,c.status,c.created_by,c.created_at,c.updated_at);
    audit("CASE_CREATED",usr,{caseId:c.id});return send(r,201,c)
  }
  
  let m=u.pathname.match(/^\/api\/cases\/([^/]+)\/evidence$/);
  if(m&&q.method==="POST"){
    if(!can(usr,"investigator"))return send(r,403,{error:"forbidden"});
    const cid=decodeURIComponent(m[1]),b=await body(q),e={id:id("ev"),case_id:cid,title:b.title||"Evidence",source_url:b.sourceUrl||"",excerpt:b.excerpt||"",captured_at:b.capturedAt||now(),content_hash:b.contentHash||"",status:b.status||"UNREVIEWED",retrieval:b.retrieval||"manual",created_by:usr.id,created_at:now()};
    db.prepare("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?,?)").run(...Object.values(e));audit("EVIDENCE_ADDED",usr,{caseId:cid,evidenceId:e.id});return send(r,201,e)
  }
  
  if(u.pathname==="/api/users"&&q.method==="GET"){if(!can(usr,"admin"))return send(r,403,{error:"admin_role_required"});return send(r,200,db.prepare("SELECT id,email,role,name,active,created_at FROM users").all())}
  
  if(u.pathname==="/api/users"&&q.method==="POST"){
    if(!can(usr,"admin"))return send(r,403,{error:"admin_role_required"});
    const b=await body(q);if(!b.email||!b.password||!b.role)return send(r,400,{error:"missing_fields"});if(String(b.password).length<16)return send(r,400,{error:"password_must_be_at_least_16_characters"});
    if(!roles[b.role])return send(r,400,{error:"invalid_role"});
    const existing=db.prepare("SELECT id FROM users WHERE lower(email)=lower(?)").get(b.email);if(existing)return send(r,409,{error:"email_already_exists"});
    const newUser={id:id("usr"),email:b.email,password_hash:await hashPassword(b.password),role:b.role,name:b.name||b.email.split("@")[0],active:1,created_at:now()};
    db.prepare("INSERT INTO users(id,email,password_hash,role,name,active,created_at) VALUES(?,?,?,?,?,?,?)").run(newUser.id,newUser.email,newUser.password_hash,newUser.role,newUser.name,newUser.active,newUser.created_at);
    audit("USER_CREATED",usr,{newUserId:newUser.id,role:newUser.role});return send(r,201,pub(newUser))
  }

  let rel=u.pathname==="/"?"index.html":u.pathname.replace(/^\/+/,""),file=path.normalize(path.join(publicDir,rel));
  if(file!==publicDir&&!file.startsWith(publicDir+path.sep))return send(r,403,{error:"forbidden"});
  if(!fs.existsSync(file)||fs.statSync(file).isDirectory())return send(r,404,{error:"not_found"});
  r.writeHead(200,{...(r._cors||{}),"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Content-Type":mime[path.extname(file).toLowerCase()]||"application/octet-stream"});fs.createReadStream(file).pipe(r)
})().catch(err=>{console.error("Request error:",err.message);if(!r.headersSent)send(r,err.message==="request_body_too_large"?413:400,{error:err.message==="request_body_too_large"?"request_body_too_large":"invalid_request"})});}).listen(port,bind,()=>console.log(`MetaTruth v0.11.0-alpha http://${bind}:${port}`));


// © 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
