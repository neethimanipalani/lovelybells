import React, { useState, useMemo } from "react";
import {
  Heart, ShieldCheck, Church, Lock, Phone, Mail, GraduationCap,
  Briefcase, Users, CheckCircle2, XCircle, Clock, Search,
  ArrowRight, Menu, X, BadgeCheck, UserCheck, LogOut, LogIn,
  ArrowUpDown, LayoutGrid, Rows3, Building2, Crown, Eye, Plus, ShieldQuestion,
  Sparkles, ChevronRight, PartyPopper, Trash2, HeartHandshake,
} from "lucide-react";

/* ============================================================
   Lovely Bells — Demo
   Church-verified matrimony · role-based access
   Roles: super admin · diocese · church admin · member
   Wording rule: always "church administration" in all UI copy.
   ============================================================ */

// ---- "Wedding" theme — wine + gold on ivory ---------------
// (token keys kept stable so every usage updates at once)
const C = {
  coral: "#6B1F32", coralDark: "#511626", tint: "#F6ECEC", tintLine: "#E3CAD0",
  ink: "#2A211C", slate: "#6E6259", line: "#EAE3DA", cloud: "#FCF9F4",
  white: "#FFFFFF", gold: "#B8902F", green: "#1A7F5A", amber: "#B26A00", blue: "#2F5C9E",
};

const SALARY_RANGES = ["Below ₹3 LPA","₹3–6 LPA","₹6–10 LPA","₹10–15 LPA","₹15–25 LPA","₹25 LPA+"];
const QUALIFICATIONS = ["High School","Diploma","B.A / B.Sc / B.Com","B.E / B.Tech","B.Ed","Nursing","M.A / M.Sc / M.Com","M.E / M.Tech","MBA","MBBS / Medical","CA / CS / Professional","PhD"];

const SEED_DIOCESES = [
  { id:"DIO-TN-S", name:"Southern Diocese" },
  { id:"DIO-TN-C", name:"Central Diocese" },
];
const SEED_CHURCHES = [
  { code:"CSI-CHN-001", name:"St. George's Cathedral", district:"Chennai",    dioceseId:"DIO-TN-C" },
  { code:"AG-CBE-014",  name:"Grace Assembly",          district:"Coimbatore", dioceseId:"DIO-TN-C" },
  { code:"RCC-MDU-007", name:"Redeemed Fellowship",     district:"Madurai",    dioceseId:"DIO-TN-S" },
  { code:"TPM-TRY-022", name:"Trinity Church",          district:"Trichy",     dioceseId:"DIO-TN-S" },
];

const ROLE = { SUPER:"super", DIOCESE:"diocese", CHURCH:"church", MEMBER:"member" };
const STATUS = { PENDING:"pending", APPROVED:"approved", REJECTED:"rejected" };
const CONTACT = { LOCKED:"locked", REQUESTED:"requested", GRANTED:"granted" };

const SEED_ACCOUNTS = [
  { id:"a-super", role:ROLE.SUPER,   email:"super@lovelybells.app",  password:"demo", name:"Platform Office" },
  { id:"a-dio-s", role:ROLE.DIOCESE, email:"south@diocese.app",      password:"demo", name:"Southern Diocese Office", dioceseId:"DIO-TN-S" },
  { id:"a-dio-c", role:ROLE.DIOCESE, email:"central@diocese.app",    password:"demo", name:"Central Diocese Office",  dioceseId:"DIO-TN-C" },
  { id:"a-ch-1",  role:ROLE.CHURCH,  email:"admin@stgeorges.app",    password:"demo", name:"St. George's Admin",      churchCode:"CSI-CHN-001" },
  { id:"a-ch-2",  role:ROLE.CHURCH,  email:"admin@grace.app",        password:"demo", name:"Grace Assembly Admin",    churchCode:"AG-CBE-014" },
  { id:"a-ch-3",  role:ROLE.CHURCH,  email:"admin@redeemed.app",     password:"demo", name:"Redeemed Admin",          churchCode:"RCC-MDU-007" },
  { id:"a-ch-4",  role:ROLE.CHURCH,  email:"admin@trinity.app",      password:"demo", name:"Trinity Admin",           churchCode:"TPM-TRY-022" },
  { id:"a-mem-1", role:ROLE.MEMBER,  email:"ananya.d@example.com",   password:"demo", name:"Ananya Daniel" },
];

const SEED_PROFILES = [
  { id:1, name:"Ananya Daniel", mobile:"98840 11223", email:"ananya.d@example.com", parentsName:"Mr. & Mrs. Daniel Raj", occupation:"Software Engineer", qualification:"B.E / B.Tech", salaryRange:"₹10–15 LPA", churchCode:"CSI-CHN-001", gender:"Female", age:26, status:STATUS.APPROVED, contactStatus:CONTACT.LOCKED, submittedAt:"2026-06-10" },
  { id:2, name:"Joel Prakash", mobile:"99620 44556", email:"joel.prakash@example.com", parentsName:"Mr. & Mrs. Prakash Kumar", occupation:"Civil Engineer", qualification:"B.E / B.Tech", salaryRange:"₹6–10 LPA", churchCode:"CSI-CHN-001", gender:"Male", age:29, status:STATUS.APPROVED, contactStatus:CONTACT.LOCKED, submittedAt:"2026-06-08" },
  { id:3, name:"Rebecca Samuel", mobile:"90030 77889", email:"rebecca.s@example.com", parentsName:"Mr. & Mrs. Samuel Devadoss", occupation:"Staff Nurse", qualification:"Nursing", salaryRange:"₹3–6 LPA", churchCode:"AG-CBE-014", gender:"Female", age:25, status:STATUS.APPROVED, contactStatus:CONTACT.LOCKED, submittedAt:"2026-06-05" },
  { id:4, name:"Immanuel George", mobile:"94440 22110", email:"immanuel.g@example.com", parentsName:"Mr. & Mrs. George Selvan", occupation:"Bank Manager", qualification:"MBA", salaryRange:"₹15–25 LPA", churchCode:"RCC-MDU-007", gender:"Male", age:31, status:STATUS.APPROVED, contactStatus:CONTACT.LOCKED, submittedAt:"2026-06-02" },
  { id:5, name:"Esther Vimala", mobile:"97870 66554", email:"esther.v@example.com", parentsName:"Mr. & Mrs. Vimal Raj", occupation:"School Teacher", qualification:"B.Ed", salaryRange:"₹3–6 LPA", churchCode:"TPM-TRY-022", gender:"Female", age:27, status:STATUS.APPROVED, contactStatus:CONTACT.LOCKED, submittedAt:"2026-05-30" },
  { id:6, name:"David Sundar", mobile:"98410 99001", email:"david.sundar@example.com", parentsName:"Mr. & Mrs. Sundar Raj", occupation:"Doctor (MBBS)", qualification:"MBBS / Medical", salaryRange:"₹25 LPA+", churchCode:"CSI-CHN-001", gender:"Male", age:30, status:STATUS.APPROVED, contactStatus:CONTACT.LOCKED, submittedAt:"2026-05-28" },
  { id:7, name:"Priscilla John", mobile:"90420 33667", email:"priscilla.j@example.com", parentsName:"Mr. & Mrs. John Wesley", occupation:"Accountant", qualification:"B.A / B.Sc / B.Com", salaryRange:"₹6–10 LPA", churchCode:"AG-CBE-014", gender:"Female", age:24, status:STATUS.PENDING, contactStatus:CONTACT.LOCKED, submittedAt:"2026-06-18" },
  { id:8, name:"Aaron Christopher", mobile:"99410 55778", email:"aaron.c@example.com", parentsName:"Mr. & Mrs. Christopher Raj", occupation:"Marketing Executive", qualification:"MBA", salaryRange:"₹6–10 LPA", churchCode:"RCC-MDU-007", gender:"Male", age:28, status:STATUS.PENDING, contactStatus:CONTACT.LOCKED, submittedAt:"2026-06-19" },
];

// Self-contained avatar: initials on a soft tinted disc. No network needed,
// so photos always render (real member photo-uploads replace these in production).
const AV_COLORS = [
  ["#0F7A5A","#E7F2EC"], ["#2F5C9E","#E8EEF7"], ["#B8860B","#FBF3DE"],
  ["#9E2A3C","#FBEFF1"], ["#5A4FCF","#ECEAFB"], ["#1E7F8C","#E3F4F6"],
  ["#A0522D","#F6EBE3"], ["#6B7A2E","#F0F3E2"],
];
const initials = (name)=>name.split(/\s+/).slice(0,2).map(w=>w[0]?.toUpperCase()||"").join("");
const avatarFor = (name, idx)=>{
  const [fg,bg] = AV_COLORS[idx % AV_COLORS.length];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>`+
    `<rect width='240' height='240' fill='${bg}'/>`+
    `<text x='50%' y='50%' dy='.06em' font-family='Georgia,serif' font-size='96' font-weight='600' fill='${fg}' text-anchor='middle' dominant-baseline='middle'>${initials(name)}</text>`+
    `</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};
(() => {
  SEED_PROFILES.forEach((p,i)=>{
    p.photo = avatarFor(p.name, i);
    // a small "gallery" of tonal variants so the detail thumbnails still work
    p.gallery = [avatarFor(p.name, i), avatarFor(p.name, i+3), avatarFor(p.name, i+5)];
  });
})();

const churchName = (c)=>SEED_CHURCHES.find(x=>x.code===c)?.name||c;
const churchDistrict = (c)=>SEED_CHURCHES.find(x=>x.code===c)?.district||"—";
const churchDiocese = (c)=>SEED_CHURCHES.find(x=>x.code===c)?.dioceseId;
const dioceseName = (id)=>SEED_DIOCESES.find(d=>d.id===id)?.name||id;

// Neutral fallback (used only if an uploaded photo URL ever fails).
const FALLBACK_AVATAR = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='#F0F0F0'/><circle cx='100' cy='78' r='34' fill='#CFCFCF'/><path d='M40 180c0-33 27-56 60-56s60 23 60 56z' fill='#CFCFCF'/></svg>`
);
const onImgError = (e)=>{ e.currentTarget.onerror=null; e.currentTarget.src=FALLBACK_AVATAR; };


// ---- Brand mark: solid < (L) + dotted B bumps, centered ----
function LogoMark({ size=34, radius=10 }) {
  return (
    <div style={{width:size, height:size, borderRadius:radius, background:C.coral, display:"grid", placeItems:"center", flexShrink:0}}>
      <svg width={size*0.7} height={size*0.7} viewBox="0 0 100 100" aria-hidden="true">
        <g fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" transform="translate(2,2)">
          {/* < (L) — solid */}
          <path d="M44 8 L12 50 L44 92" stroke="#fff"/>
          {/* B: two bumps, dotted to differentiate */}
          <path d="M50 6 C84 6 84 46 50 48" stroke="#D4AF37" strokeDasharray="0.5 9"/>
          <path d="M50 48 C86 48 86 94 50 94" stroke="#D4AF37" strokeDasharray="0.5 9"/>
        </g>
      </svg>
    </div>
  );
}

// ============================================================
export default function LovelyBells() {
  const [dioceses,setDioceses]=useState(SEED_DIOCESES);
  const [churches,setChurches]=useState(SEED_CHURCHES);
  const [accounts,setAccounts]=useState(SEED_ACCOUNTS);
  const [profiles,setProfiles]=useState(SEED_PROFILES);

  const [session,setSession]=useState(null);
  const [route,setRoute]=useState("home");
  const [detailId,setDetailId]=useState(null);
  const [menuOpen,setMenuOpen]=useState(false);
  const [toast,setToast]=useState(null);
  const [guide,setGuide]=useState(true);   // presenter walkthrough strip
  const [celebrate,setCelebrate]=useState(null); // {icon,title,body} success moment

  const flash=(m)=>{ setToast(m); setTimeout(()=>setToast(null),2600); };
  const go=(r)=>{ setRoute(r); setDetailId(null); setMenuOpen(false); window.scrollTo(0,0); };

  const login=(email,password)=>{
    const acc=accounts.find(a=>a.email.toLowerCase()===email.trim().toLowerCase()&&a.password===password);
    if(!acc){ flash("Email or password is incorrect."); return; }
    setSession(acc); flash(`Signed in as ${acc.name}.`);
    go(acc.role===ROLE.MEMBER?"browse":"console");
  };
  const logout=()=>{ setSession(null); go("home"); flash("Signed out."); };

  const approve=(id)=>{
    const p=profiles.find(x=>x.id===id);
    setProfiles(ps=>ps.map(x=>x.id===id?{...x,status:STATUS.APPROVED}:x));
    setCelebrate({ kind:"approve", title:"Approved by your church", body:`${p?.name||"This member"} is now visible to families in your congregation. Your church endorsed this match — that's the trust families are looking for.` });
  };
  const reject =(id)=>{ setProfiles(p=>p.map(x=>x.id===id?{...x,status:STATUS.REJECTED}:x)); flash("Profile rejected — it stays hidden from members."); };
  const requestContact=(id)=>{ setProfiles(p=>p.map(x=>x.id===id?{...x,contactStatus:CONTACT.REQUESTED}:x)); flash("Request sent — the number unlocks only with their consent."); };
  const grantContact  =(id)=>{
    const p=profiles.find(x=>x.id===id);
    setProfiles(ps=>ps.map(x=>x.id===id?{...x,contactStatus:CONTACT.GRANTED}:x));
    setCelebrate({ kind:"consent", title:"Both families agreed", body:`The mobile number is now shared with consent on both sides. No cold contact, no pressure — just two families ready to talk.` });
  };

  const addProfile=(data)=>{
    const id=profiles.reduce((m,p)=>Math.max(m,p.id),0)+1;
    const av=avatarFor(data.name, id);
    setProfiles(p=>[...p,{...data,id,status:STATUS.PENDING,contactStatus:CONTACT.LOCKED,photo:av,gallery:[av,avatarFor(data.name,id+3),avatarFor(data.name,id+5)],submittedAt:"2026-06-30"}]);
    setAccounts(a=>a.find(x=>x.email.toLowerCase()===data.email.toLowerCase())?a:[...a,{id:"a-mem-"+id,role:ROLE.MEMBER,email:data.email,password:"demo",name:data.name}]);
    go("login"); flash("Registration submitted — pending church administration approval.");
  };
  const addChurch=(c)=>{ setChurches(x=>[...x,c]); flash(`Church "${c.name}" registered.`); };
  const addDiocese=(d)=>{ setDioceses(x=>[...x,d]); flash(`Diocese "${d.name}" created.`); };
  const addAccount=(acc)=>{ setAccounts(x=>[...x,acc]); flash(`Account for ${acc.email} created.`); };

  const detail=profiles.find(p=>p.id===detailId);

  return (
    <div style={{fontFamily:"'Inter', system-ui, sans-serif", color:C.ink, background:C.white, minHeight:"100vh", paddingBottom: guide ? 116 : 0}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap');
        *{box-sizing:border-box;}
        .serif{font-family:'Fraunces',Georgia,serif;}
        .btn{cursor:pointer;border:none;font-weight:600;transition:all .15s;}
        .btn:focus-visible{outline:2px solid ${C.coral};outline-offset:2px;}
        .card-hover{transition:transform .18s,box-shadow .18s;}
        .card-hover:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.10);}
        @media(prefers-reduced-motion:reduce){*{transition:none!important;}}
      `}</style>

      <Nav route={route} go={go} menuOpen={menuOpen} setMenuOpen={setMenuOpen} session={session} logout={logout}/>

      <GuideStrip show={guide} setShow={setGuide} route={route} session={session} profiles={profiles} go={go}/>

      {toast && <div style={{position:"fixed", top:80, left:"50%", transform:"translateX(-50%)", zIndex:60, background:C.ink, color:"#fff", padding:"12px 20px", borderRadius:12, fontSize:14, fontWeight:500, boxShadow:"0 8px 24px rgba(0,0,0,.25)", maxWidth:"92%", textAlign:"center"}}>{toast}</div>}

      {celebrate && <Celebrate data={celebrate} onClose={()=>setCelebrate(null)}/>}

      {route==="home"   && <Home go={go}/>}
      {route==="browse" && !detail && <Browse profiles={profiles} openDetail={(id)=>{setDetailId(id);window.scrollTo(0,0);}}/>}
      {route==="browse" && detail  && <Detail p={detail} back={()=>setDetailId(null)} requestContact={requestContact} grantContact={grantContact}/>}
      {route==="register" && <Register addProfile={addProfile} churches={churches}/>}
      {route==="login" && <Login login={login} go={go}/>}
      {route==="console" && session && <Console session={session} profiles={profiles} churches={churches} dioceses={dioceses} accounts={accounts} approve={approve} reject={reject} addChurch={addChurch} addDiocese={addDiocese} addAccount={addAccount}/>}
      {route==="console" && !session && <GateToLogin go={go}/>}

      <Footer go={go}/>
    </div>
  );
}

// ---- Guided walkthrough (bottom-pinned, mobile-friendly) ---
function GuideStrip({ show, setShow, route, session, profiles, go }) {
  const [open,setOpen]=useState(false); // expanded full-steps view (mobile)
  const steps = [
    { n:1, label:"Member registers", hint:"Fill the form and submit — the profile starts hidden.", goto:()=>go("register") },
    { n:2, label:"Church approves",  hint:"Sign in as a church admin and approve the pending profile.", goto:()=>go(session?.role==="church"?"console":"login") },
    { n:3, label:"Now she's live",   hint:"Browse profiles — only church-approved members appear.", goto:()=>go("browse") },
    { n:4, label:"Connect with consent", hint:"Open a profile and request the number — it unlocks only with consent.", goto:()=>go("browse") },
  ];
  // auto-follow: infer the step from where the presenter currently is
  let active = 1;
  if (route==="register") active = 1;
  else if (route==="console" && session?.role===ROLE.CHURCH) active = 2;
  else if (route==="browse") active = profiles.some(p=>p.contactStatus!=="locked") ? 4 : 3;
  else if (route==="login") active = 2;
  const cur = steps.find(s=>s.n===active) || steps[0];
  const tap = (s)=>{ setOpen(false); s.goto(); };

  if (!show) return (
    <button className="btn" onClick={()=>setShow(true)} style={{position:"fixed", bottom:16, right:16, zIndex:70, background:C.coral, color:"#fff", borderRadius:24, padding:"10px 16px", fontSize:13, display:"inline-flex", alignItems:"center", gap:7, boxShadow:"0 6px 20px rgba(0,0,0,.25)"}}><Sparkles size={15}/> Demo guide</button>
  );

  return (
    <div style={{position:"fixed", left:0, right:0, bottom:0, zIndex:70, background:`linear-gradient(90deg, ${C.coralDark}, ${C.coral})`, color:"#fff", boxShadow:"0 -6px 24px rgba(0,0,0,.2)"}}>
      <div style={{maxWidth:1180, margin:"0 auto", padding:"10px 14px"}}>

        {/* clickable step pills (toggle on mobile; always on desktop) */}
        <div data-guide-steps style={{display:open?"flex":"none", flexWrap:"wrap", gap:6, marginBottom:10}}>
          {steps.map((s)=>(
            <button key={s.n} className="btn" onClick={()=>tap(s)} title={`Go to step ${s.n}`} style={{display:"inline-flex", alignItems:"center", gap:6, background:s.n===active?"#fff":"rgba(255,255,255,.16)", color:s.n===active?C.coral:"#fff", padding:"5px 11px", borderRadius:16, fontSize:12.5, fontWeight:600}}>
              <span style={{display:"grid", placeItems:"center", width:18, height:18, borderRadius:"50%", background:s.n===active?C.coral:"rgba(255,255,255,.28)", color:"#fff", fontSize:11, fontWeight:700}}>{s.n}</span>
              {s.label}
            </button>
          ))}
        </div>

        {/* compact current-step row */}
        <div style={{display:"flex", alignItems:"center", gap:11}}>
          <span style={{display:"grid", placeItems:"center", width:30, height:30, borderRadius:"50%", background:"#fff", color:C.coral, fontSize:14, fontWeight:700, flexShrink:0}}>{active}</span>
          <div style={{flex:1, minWidth:0}}>
            <div style={{fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".05em", opacity:.85, display:"flex", alignItems:"center", gap:6}}><Sparkles size={12}/> Demo guide · Step {active} of 4 · tap a step to jump</div>
            <div style={{fontSize:13.5, lineHeight:1.35, marginTop:2}}><strong>{cur.label}.</strong> <span style={{opacity:.92}}>{cur.hint}</span></div>
          </div>
          <button className="btn" onClick={()=>setOpen(o=>!o)} aria-label="Toggle all steps" data-guide-toggle style={{background:"rgba(255,255,255,.18)", color:"#fff", borderRadius:8, padding:6, display:"flex", flexShrink:0}}><ChevronRight size={16} style={{transform:open?"rotate(-90deg)":"rotate(90deg)", transition:"transform .15s"}}/></button>
          <button className="btn" onClick={()=>setShow(false)} aria-label="Hide guide" style={{background:"rgba(255,255,255,.18)", color:"#fff", borderRadius:8, padding:6, display:"flex", flexShrink:0}}><X size={16}/></button>
        </div>
      </div>
      <style>{`@media(min-width:780px){ [data-guide-steps]{display:flex!important;} [data-guide-toggle]{display:none!important;} }`}</style>
    </div>
  );
}

// ---- Celebration / success moment --------------------------
function Celebrate({ data, onClose }) {
  const isApprove = data.kind==="approve";
  const Icon = isApprove ? BadgeCheck : HeartHandshake;
  const accent = isApprove ? C.green : C.coral;
  return (
    <div onClick={onClose} style={{position:"fixed", inset:0, zIndex:80, background:"rgba(20,30,25,.55)", backdropFilter:"blur(3px)", display:"grid", placeItems:"center", padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff", borderRadius:24, padding:"38px 30px 30px", maxWidth:420, width:"100%", textAlign:"center", boxShadow:"0 24px 60px rgba(0,0,0,.3)", animation:"pop .25s ease-out"}}>
        <div style={{width:76, height:76, borderRadius:"50%", background:accent+"18", display:"grid", placeItems:"center", margin:"0 auto 18px", position:"relative"}}>
          <Icon size={38} color={accent}/>
          <PartyPopper size={20} color={C.gold} style={{position:"absolute", top:-4, right:-2}}/>
        </div>
        <h2 className="serif" style={{fontSize:25, fontWeight:600, margin:"0 0 10px", color:C.ink}}>{data.title}</h2>
        <p style={{fontSize:15, color:C.slate, lineHeight:1.55, margin:"0 0 24px"}}>{data.body}</p>
        <button className="btn" onClick={onClose} style={{background:accent, color:"#fff", padding:"13px 28px", borderRadius:24, fontSize:15, width:"100%"}}>Continue</button>
      </div>
      <style>{`@keyframes pop{from{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}`}</style>
    </div>
  );
}

// ---- Navigation --------------------------------------------
function Nav({ route, go, menuOpen, setMenuOpen, session, logout }) {
  const links=[["home","Home"],["browse","Browse Profiles"],["register","Register"]];
  const isStaff=session&&session.role!==ROLE.MEMBER;
  return (
    <header style={{position:"sticky", top:0, zIndex:50, background:"rgba(255,255,255,.94)", backdropFilter:"blur(8px)", borderBottom:`1px solid ${C.line}`}}>
      <div style={{maxWidth:1180, margin:"0 auto", padding:"0 18px", height:66, display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        <button className="btn" onClick={()=>go("home")} style={{background:"none", display:"flex", alignItems:"center", gap:9, flexShrink:0}}>
          <LogoMark size={34} radius={10}/>
          <span className="serif" style={{fontSize:21, fontWeight:600, whiteSpace:"nowrap"}}>Lovely Bells</span>
        </button>

        <nav style={{alignItems:"center", gap:2, display:"none"}} data-desktop-nav>
          {links.map(([k,label])=>{const active=route===k;return (
            <button key={k} className="btn" onClick={()=>go(k)} style={{background:"none", color:active?C.ink:C.slate, padding:"8px 13px", fontSize:14.5, position:"relative", fontWeight:active?600:500}}>
              {label}{active&&<span style={{position:"absolute", left:13, right:13, bottom:-2, height:2.5, background:C.coral, borderRadius:2}}/>}
            </button>);})}
          {isStaff && <button className="btn" onClick={()=>go("console")} style={{background:"none", color:route==="console"?C.ink:C.slate, padding:"8px 13px", fontSize:14.5, fontWeight:route==="console"?600:500}}>Console</button>}
          {session
            ? <button className="btn" onClick={logout} style={{background:C.cloud, color:C.ink, padding:"9px 16px", borderRadius:24, fontSize:14, marginLeft:8, display:"flex", alignItems:"center", gap:6}}><LogOut size={15}/> Sign out</button>
            : <button className="btn" onClick={()=>go("login")} style={{background:C.coral, color:"#fff", padding:"10px 20px", borderRadius:24, fontSize:14.5, marginLeft:8, display:"flex", alignItems:"center", gap:6}}><LogIn size={15}/> Sign in</button>}
        </nav>

        <button className="btn" onClick={()=>setMenuOpen(o=>!o)} aria-label="Menu" aria-expanded={menuOpen} style={{background:menuOpen?C.cloud:"none", padding:9, borderRadius:10, display:"flex"}} data-burger>{menuOpen?<X size={22}/>:<Menu size={22}/>}</button>
      </div>

      {menuOpen && (
        <div style={{borderTop:`1px solid ${C.line}`, padding:"6px 14px 16px"}}>
          {links.map(([k,label])=>{const active=route===k;return (
            <button key={k} className="btn" onClick={()=>go(k)} style={{display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", textAlign:"left", background:active?C.tint:"none", color:active?C.coral:C.ink, padding:"14px", fontSize:16, fontWeight:active?600:500, borderRadius:12, marginTop:4}}>{label}{active&&<span style={{width:7,height:7,borderRadius:"50%",background:C.coral}}/>}</button>);})}
          {isStaff && <button className="btn" onClick={()=>go("console")} style={{display:"block", width:"100%", textAlign:"left", background:route==="console"?C.tint:"none", color:route==="console"?C.coral:C.ink, padding:"14px", fontSize:16, borderRadius:12, marginTop:4}}>Console</button>}
          {session
            ? <button className="btn" onClick={logout} style={{display:"flex", alignItems:"center", gap:8, width:"100%", background:C.cloud, color:C.ink, padding:"14px", borderRadius:12, fontSize:16, marginTop:10}}><LogOut size={17}/> Sign out</button>
            : <button className="btn" onClick={()=>go("login")} style={{display:"flex", alignItems:"center", gap:8, width:"100%", background:C.coral, color:"#fff", padding:"14px", borderRadius:12, fontSize:16, marginTop:10}}><LogIn size={17}/> Sign in</button>}
        </div>
      )}
      <style>{`@media(min-width:880px){ [data-desktop-nav]{display:flex!important;} [data-burger]{display:none!important;} }`}</style>
    </header>
  );
}

// ---- Home --------------------------------------------------
function Home({ go }) {
  return (
    <main>
      <section style={{background:`linear-gradient(180deg, ${C.tint} 0%, #fff 100%)`, padding:"60px 20px 52px"}}>
        <div style={{maxWidth:1180, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr", gap:40, alignItems:"center"}} data-hero>
          <div>
            <div style={{display:"inline-flex", alignItems:"center", gap:8, background:"#fff", border:`1px solid ${C.line}`, padding:"7px 14px", borderRadius:24, fontSize:13, fontWeight:600, color:C.coral, marginBottom:22}}><ShieldCheck size={15}/> A matrimony platform — not a dating app</div>
            <h1 className="serif" style={{fontSize:"clamp(34px,6vw,56px)", lineHeight:1.05, fontWeight:600, margin:"0 0 18px", letterSpacing:"-.02em"}}>Marriage, the way<br/><span style={{color:C.coral}}>God intended.</span></h1>
            <p style={{fontSize:18, color:C.slate, lineHeight:1.55, maxWidth:520, margin:"0 0 28px"}}>Genuine, active profiles — every one approved by a real church. No casual dating, no fake accounts, no money-first walls. Just families of faith, connecting through the community they already trust.</p>
            <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
              <button className="btn" onClick={()=>go("register")} style={{background:C.coral, color:"#fff", padding:"15px 28px", borderRadius:28, fontSize:16, display:"flex", alignItems:"center", gap:8}}>Register your profile <ArrowRight size={18}/></button>
              <button className="btn" onClick={()=>go("browse")} style={{background:"#fff", color:C.ink, border:`1px solid ${C.ink}`, padding:"15px 28px", borderRadius:28, fontSize:16}}>Browse profiles</button>
            </div>
            <div style={{display:"flex", gap:28, marginTop:34, flexWrap:"wrap"}}>
              {[["100%","Administration-approved"],["0","Fake profiles"],["Free","Within your church"]].map(([n,l])=>(<div key={l}><div className="serif" style={{fontSize:25, fontWeight:600, color:C.coral}}>{n}</div><div style={{fontSize:13.5, color:C.slate}}>{l}</div></div>))}
            </div>
          </div>
          <div style={{position:"relative"}}>
            <div style={{background:`linear-gradient(135deg, ${C.tint} 0%, ${C.coral}22 100%)`, borderRadius:24, padding:"36px 28px", boxShadow:"0 20px 50px rgba(0,0,0,.12)"}}>
              <div style={{display:"flex", justifyContent:"center", marginBottom:8}}>
                <img src={avatarFor("Grace Mary", 0)} onError={onImgError} alt="Bride" style={{width:130, height:130, borderRadius:"50%", objectFit:"cover", border:"5px solid #fff", boxShadow:"0 8px 20px rgba(0,0,0,.15)", marginRight:-22, zIndex:2}}/>
                <img src={avatarFor("John Samuel", 1)} onError={onImgError} alt="Groom" style={{width:130, height:130, borderRadius:"50%", objectFit:"cover", border:"5px solid #fff", boxShadow:"0 8px 20px rgba(0,0,0,.15)", marginTop:34}}/>
              </div>
              <div style={{textAlign:"center", marginTop:18}}>
                <div className="serif" style={{fontSize:22, fontWeight:600, color:C.ink, display:"flex", alignItems:"center", justifyContent:"center", gap:8}}><Heart size={18} color={C.coral} fill={C.coral}/> Joined in faith</div>
                <p style={{fontSize:13.5, color:C.slate, margin:"6px 0 0"}}>Two families, one church, a lifetime ahead.</p>
              </div>
            </div>
            <div style={{position:"absolute", bottom:-14, left:18, background:"#fff", padding:"12px 16px", borderRadius:14, boxShadow:"0 8px 24px rgba(0,0,0,.15)", display:"flex", alignItems:"center", gap:10}}><BadgeCheck size={26} color={C.green}/><div><div style={{fontSize:13.5, fontWeight:700}}>Approved by</div><div style={{fontSize:12.5, color:C.slate}}>St. George's Cathedral</div></div></div>
          </div>
        </div>
      </section>

      <section style={{background:C.ink, color:"#fff", padding:"18px 20px"}}>
        <div style={{maxWidth:1180, margin:"0 auto", display:"flex", justifyContent:"center", gap:"clamp(16px,5vw,60px)", flexWrap:"wrap", fontSize:14, fontWeight:500}}>
          <span style={{display:"flex", gap:8, alignItems:"center"}}><Church size={16}/> Marriage-intent only</span>
          <span style={{display:"flex", gap:8, alignItems:"center"}}><BadgeCheck size={16}/> Genuine, active profiles</span>
          <span style={{display:"flex", gap:8, alignItems:"center"}}><Lock size={16}/> Numbers shared only with consent</span>
          <span style={{display:"flex", gap:8, alignItems:"center"}}><UserCheck size={16}/> Families connect with families</span>
        </div>
      </section>

      <section style={{padding:"60px 20px", maxWidth:1180, margin:"0 auto"}}>
        <p style={{textAlign:"center", color:C.coral, fontWeight:700, fontSize:13, letterSpacing:".08em", textTransform:"uppercase", margin:"0 0 10px"}}>How it works</p>
        <h2 className="serif" style={{textAlign:"center", fontSize:"clamp(28px,4vw,40px)", fontWeight:600, margin:"0 0 44px"}}>Trust, built in four steps</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:22}}>
          {[
            [Church,"Register with church code","Your church gives you a unique code that ties your profile to a real congregation."],
            [ShieldCheck,"Administration approves","Nothing goes live until your church administration reviews and approves your profile."],
            [Search,"Browse verified profiles","See only real, endorsed members — within your church, then your diocese."],
            [Lock,"Connect with consent","A mobile number is shared only after both sides agree. No cold contact, ever."],
          ].map(([Icon,t,d],i)=>(
            <div key={t} style={{background:"#fff", border:`1px solid ${C.line}`, borderRadius:18, padding:"26px 22px"}}>
              <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:14}}><div style={{width:42, height:42, borderRadius:12, background:C.tint, display:"grid", placeItems:"center"}}><Icon size={21} color={C.coral}/></div><span className="serif" style={{fontSize:30, fontWeight:600, color:C.gold, opacity:.55}}>{`0${i+1}`}</span></div>
              <h3 style={{fontSize:17, fontWeight:700, margin:"0 0 8px"}}>{t}</h3>
              <p style={{fontSize:14.5, color:C.slate, lineHeight:1.5, margin:0}}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{background:C.cloud, padding:"56px 20px"}}>
        <div style={{maxWidth:1000, margin:"0 auto"}}>
          <p style={{textAlign:"center", color:C.coral, fontWeight:700, fontSize:13, letterSpacing:".08em", textTransform:"uppercase", margin:"0 0 10px"}}>Our promise</p>
          <h2 className="serif" style={{textAlign:"center", fontSize:"clamp(26px,4vw,38px)", fontWeight:600, margin:"0 0 12px"}}>A pure, genuine path to marriage</h2>
          <p style={{textAlign:"center", color:C.slate, fontSize:16.5, lineHeight:1.55, maxWidth:620, margin:"0 auto 38px"}}>Lovely Bells exists for one purpose — God-honouring marriage. It is not a dating app, and never will be.</p>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:18}}>
            {[
              [Heart,"Marriage, not dating","No swiping, no casual chat. Every member is here with the serious intention of finding a life partner."],
              [BadgeCheck,"Genuine & active","Profiles are church-endorsed and kept current. Inactive ones are quietly retired, so what you see is real."],
              [Users,"Families, together","Built for families to connect with families — the way Christian marriages have always begun."],
              [Lock,"Privacy with dignity","Mobile numbers stay private until both sides agree. No cold messages, no pressure, ever."],
            ].map(([Icon,t,d])=>(
              <div key={t} style={{background:"#fff", border:`1px solid ${C.line}`, borderRadius:18, padding:"24px 22px"}}>
                <div style={{width:44, height:44, borderRadius:12, background:C.tint, display:"grid", placeItems:"center", marginBottom:14}}><Icon size={22} color={C.coral}/></div>
                <h3 style={{fontSize:16.5, fontWeight:700, margin:"0 0 7px"}}>{t}</h3>
                <p style={{fontSize:14, color:C.slate, lineHeight:1.5, margin:0}}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:"56px 20px", maxWidth:1180, margin:"0 auto"}}>
        <div style={{background:C.ink, color:"#fff", borderRadius:24, padding:"clamp(28px,5vw,48px)", display:"grid", gridTemplateColumns:"1fr", gap:32}} data-church-cta>
          <div>
            <p style={{color:"#fff", opacity:.7, fontWeight:700, fontSize:12.5, letterSpacing:".08em", textTransform:"uppercase", margin:"0 0 10px"}}>For churches</p>
            <h2 className="serif" style={{fontSize:"clamp(25px,4vw,34px)", fontWeight:600, margin:"0 0 12px", lineHeight:1.15}}>Your church stays in control. Always.</h2>
            <p style={{fontSize:15.5, opacity:.85, lineHeight:1.6, margin:0}}>Lovely Bells doesn't replace your ministry — it serves it. Nothing happens to your members without your church's approval, and you can step in at any time.</p>
          </div>
          <div style={{display:"grid", gap:14}}>
            {[
              [ShieldCheck,"You approve every profile","No member from your church appears until your administration reviews and approves them. No exceptions."],
              [Lock,"Private numbers stay private","No contact details are ever public. They're shared only when both families consent — never scraped, never sold."],
              [Trash2,"You can remove anyone, anytime","If a member leaves or a concern arises, your church can disable a profile instantly. You hold the keys."],
            ].map(([Icon,t,d])=>(
              <div key={t} style={{display:"flex", gap:14, alignItems:"flex-start"}}>
                <div style={{width:40, height:40, borderRadius:11, background:"rgba(255,255,255,.12)", display:"grid", placeItems:"center", flexShrink:0}}><Icon size={20} color="#fff"/></div>
                <div><div style={{fontWeight:700, fontSize:15.5, marginBottom:3}}>{t}</div><div style={{fontSize:13.5, opacity:.8, lineHeight:1.5}}>{d}</div></div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(min-width:780px){ [data-church-cta]{grid-template-columns:1fr 1.1fr; align-items:center; gap:48px;} }`}</style>
      </section>

      <section style={{background:C.coral, color:"#fff", padding:"54px 20px", textAlign:"center"}}>
        <h2 className="serif" style={{fontSize:"clamp(26px,4vw,38px)", fontWeight:600, margin:"0 0 14px"}}>Ready to find a verified match?</h2>
        <p style={{fontSize:17, opacity:.92, margin:"0 0 26px"}}>Free for members within your church. Ask your church for your code.</p>
        <button className="btn" onClick={()=>go("register")} style={{background:"#fff", color:C.coral, padding:"15px 32px", borderRadius:28, fontSize:16}}>Register now</button>
      </section>
    </main>
  );
}

// ---- Browse ------------------------------------------------
const SORTS = {
  newest:  { label:"Newest first",     fn:(a,b)=>b.submittedAt.localeCompare(a.submittedAt) },
  ageAsc:  { label:"Age: low to high", fn:(a,b)=>a.age-b.age },
  ageDesc: { label:"Age: high to low", fn:(a,b)=>b.age-a.age },
  nameAsc: { label:"Name: A to Z",     fn:(a,b)=>a.name.localeCompare(b.name) },
};
function Browse({ profiles, openDetail }) {
  const [district,setDistrict]=useState("All"); const [gender,setGender]=useState("All");
  const [qual,setQual]=useState("All"); const [query,setQuery]=useState("");
  const [sort,setSort]=useState("newest"); const [view,setView]=useState("grid");
  const districts=["All",...new Set(SEED_CHURCHES.map(c=>c.district))];
  const quals=["All",...new Set(profiles.filter(p=>p.status===STATUS.APPROVED).map(p=>p.qualification))];
  const shown=useMemo(()=>{
    const q=query.trim().toLowerCase();
    return profiles.filter(p=>p.status===STATUS.APPROVED)
      .filter(p=>district==="All"||churchDistrict(p.churchCode)===district)
      .filter(p=>gender==="All"||p.gender===gender)
      .filter(p=>qual==="All"||p.qualification===qual)
      .filter(p=>!q||p.name.toLowerCase().includes(q)||p.occupation.toLowerCase().includes(q)||churchName(p.churchCode).toLowerCase().includes(q))
      .sort(SORTS[sort].fn);
  },[profiles,district,gender,qual,query,sort]);
  const chips=[district!=="All"&&["District: "+district,()=>setDistrict("All")],gender!=="All"&&["For: "+gender,()=>setGender("All")],qual!=="All"&&["Qualification: "+qual,()=>setQual("All")],query.trim()&&['"'+query.trim()+'"',()=>setQuery("")]].filter(Boolean);
  const clearAll=()=>{setDistrict("All");setGender("All");setQual("All");setQuery("");};
  return (
    <main style={{maxWidth:1180, margin:"0 auto", padding:"34px 20px 64px"}}>
      <h1 className="serif" style={{fontSize:31, fontWeight:600, margin:"0 0 4px"}}>Verified profiles</h1>
      <p style={{color:C.slate, margin:"0 0 22px"}}>Browse faith-rooted, administration-approved members.</p>
      <div style={{position:"relative", marginBottom:14}}>
        <Search size={18} color={C.slate} style={{position:"absolute", left:16, top:"50%", transform:"translateY(-50%)"}}/>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, occupation or church" style={{width:"100%", padding:"14px 16px 14px 46px", borderRadius:30, border:`1px solid ${C.line}`, fontSize:15, color:C.ink, fontFamily:"inherit"}}/>
      </div>
      <div data-filter-grid style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14}}>
        <Field2 label="District"><select value={district} onChange={e=>setDistrict(e.target.value)} style={sel}>{districts.map(o=><option key={o}>{o}</option>)}</select></Field2>
        <Field2 label="Looking for"><select value={gender} onChange={e=>setGender(e.target.value)} style={sel}>{["All","Female","Male"].map(o=><option key={o}>{o}</option>)}</select></Field2>
        <Field2 label="Qualification"><select value={qual} onChange={e=>setQual(e.target.value)} style={sel}>{quals.map(o=><option key={o}>{o}</option>)}</select></Field2>
        <Field2 label="Sort by" icon={<ArrowUpDown size={14}/>}><select value={sort} onChange={e=>setSort(e.target.value)} style={sel}>{Object.keys(SORTS).map(k=><option key={k} value={k}>{SORTS[k].label}</option>)}</select></Field2>
      </div>
      <div style={{display:"flex", justifyContent:"flex-end", marginBottom:16}}>
        <div style={{display:"inline-flex", border:`1px solid ${C.line}`, borderRadius:12, overflow:"hidden"}}>{[["grid",LayoutGrid],["list",Rows3]].map(([v,Icon])=>(<button key={v} className="btn" onClick={()=>setView(v)} aria-label={v+" view"} style={{background:view===v?C.ink:"#fff", color:view===v?"#fff":C.slate, padding:"10px 14px", display:"flex"}}><Icon size={17}/></button>))}</div>
      </div>
      <style>{`@media(min-width:720px){ [data-filter-grid]{grid-template-columns:repeat(4,1fr);} }`}</style>
      {chips.length>0 && (<div style={{display:"flex", gap:8, flexWrap:"wrap", alignItems:"center", marginBottom:18}}>{chips.map(([label,clear])=>(<button key={label} className="btn" onClick={clear} style={{display:"flex", alignItems:"center", gap:6, background:C.tint, color:C.coral, border:`1px solid ${C.tintLine}`, padding:"6px 12px", borderRadius:20, fontSize:13, fontWeight:600}}>{label} <X size={13}/></button>))}<button className="btn" onClick={clearAll} style={{background:"none", color:C.slate, fontSize:13, textDecoration:"underline", padding:"6px 4px"}}>Clear all</button></div>)}
      <p style={{color:C.slate, fontSize:14, margin:"0 0 18px"}}><strong style={{color:C.ink}}>{shown.length}</strong> {shown.length===1?"member":"members"} found</p>
      {view==="grid"
        ? <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:22}}>{shown.map(p=><GridCard key={p.id} p={p} onClick={()=>openDetail(p.id)}/>)}</div>
        : <div style={{display:"grid", gap:12}}>{shown.map(p=><ListRow key={p.id} p={p} onClick={()=>openDetail(p.id)}/>)}</div>}
      {shown.length===0 && (<div style={{textAlign:"center", padding:"56px 20px", color:C.slate}}><Search size={36} color={C.line} style={{margin:"0 auto 12px", display:"block"}}/><p style={{fontWeight:600, color:C.ink, margin:"0 0 4px"}}>No profiles match your filters</p><p style={{margin:"0 0 16px", fontSize:14}}>Try widening the district or clearing a filter.</p><button className="btn" onClick={clearAll} style={{background:C.coral, color:"#fff", padding:"11px 22px", borderRadius:24, fontSize:14}}>Clear all filters</button></div>)}
    </main>
  );
}
const sel={ width:"100%", padding:"11px 14px", borderRadius:12, border:`1px solid ${C.line}`, fontSize:14.5, color:C.ink, background:"#fff", fontFamily:"inherit", cursor:"pointer" };
function Field2({ label, icon, children }) { return <label style={{display:"flex", flexDirection:"column", gap:5, fontSize:12, color:C.slate, fontWeight:600}}><span style={{display:"flex", alignItems:"center", gap:5}}>{icon}{label}</span>{children}</label>; }
function GridCard({ p, onClick }) {
  return (
    <button className="btn card-hover" onClick={onClick} style={{background:"#fff", border:`1px solid ${C.line}`, borderRadius:18, overflow:"hidden", textAlign:"left", padding:0}}>
      <div style={{position:"relative"}}><img src={p.photo} onError={onImgError} alt={p.name} style={{width:"100%", height:240, objectFit:"cover"}}/><span style={{position:"absolute", top:12, left:12, background:"rgba(255,255,255,.95)", color:C.green, fontSize:12, fontWeight:700, padding:"5px 10px", borderRadius:20, display:"flex", alignItems:"center", gap:5}}><BadgeCheck size={14}/> Verified</span></div>
      <div style={{padding:"16px 16px 18px"}}><div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline"}}><h3 style={{fontSize:17, fontWeight:700, margin:0}}>{p.name}</h3><span style={{fontSize:14, color:C.slate}}>{p.age}</span></div><p style={{fontSize:14, color:C.slate, margin:"6px 0 0", display:"flex", alignItems:"center", gap:6}}><Briefcase size={14}/> {p.occupation}</p><p style={{fontSize:13.5, color:C.slate, margin:"5px 0 0", display:"flex", alignItems:"center", gap:6}}><GraduationCap size={14}/> {p.qualification}</p><p style={{fontSize:13.5, color:C.slate, margin:"5px 0 0", display:"flex", alignItems:"center", gap:6}}><Church size={14}/> {churchName(p.churchCode)}</p></div>
    </button>
  );
}
function ListRow({ p, onClick }) {
  return (
    <button className="btn card-hover" onClick={onClick} style={{background:"#fff", border:`1px solid ${C.line}`, borderRadius:16, padding:12, display:"flex", gap:13, alignItems:"center", width:"100%", textAlign:"left"}}>
      <img src={p.photo} onError={onImgError} alt={p.name} style={{width:68, height:68, borderRadius:12, objectFit:"cover", flexShrink:0}}/>
      <div style={{flex:1, minWidth:0}}>
        <div style={{display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", rowGap:2}}>
          <h3 style={{fontSize:16, fontWeight:700, margin:0, lineHeight:1.2}}>{p.name}, {p.age}</h3>
          <span style={{display:"inline-flex", alignItems:"center", gap:3, color:C.green, fontSize:11.5, fontWeight:700, flexShrink:0}}><BadgeCheck size={13}/> Verified</span>
        </div>
        <p style={{fontSize:13, color:C.slate, margin:"4px 0 0", lineHeight:1.35}}>{p.occupation} · {p.qualification} · {p.salaryRange}</p>
        <p style={{fontSize:12.5, color:C.slate, margin:"3px 0 0", display:"flex", alignItems:"center", gap:5}}><Church size={13} style={{flexShrink:0}}/> <span style={{overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{churchName(p.churchCode)} · {churchDistrict(p.churchCode)}</span></p>
      </div>
      <ArrowRight size={18} color={C.slate} style={{flexShrink:0}}/>
    </button>
  );
}

// ---- Detail + consent --------------------------------------
function Detail({ p, back, requestContact, grantContact }) {
  const gallery=p.gallery&&p.gallery.length?p.gallery:[p.photo];
  const [active,setActive]=useState(0);
  const rows=[[Users,"Parents",p.parentsName],[Briefcase,"Occupation",p.occupation],[GraduationCap,"Qualification",p.qualification],[Heart,"Salary range",p.salaryRange],[Church,"Church",`${churchName(p.churchCode)} · ${churchDistrict(p.churchCode)}`],[Mail,"Email",p.email]];
  return (
    <main style={{maxWidth:820, margin:"0 auto", padding:"24px 20px 64px"}}>
      <button className="btn" onClick={back} style={{background:"none", color:C.slate, fontSize:14.5, marginBottom:18}}>← Back to profiles</button>
      <div style={{display:"grid", gridTemplateColumns:"1fr", gap:28}} data-detail>
        <div>
          <div style={{position:"relative"}}><img src={gallery[active]} onError={onImgError} alt={p.name} style={{width:"100%", height:360, objectFit:"cover", borderRadius:20}}/><span style={{position:"absolute", top:14, left:14, background:"rgba(255,255,255,.95)", color:C.green, fontSize:12.5, fontWeight:700, padding:"6px 12px", borderRadius:20, display:"flex", alignItems:"center", gap:5}}><BadgeCheck size={14}/> Verified</span></div>
          {gallery.length>1 && <div style={{display:"flex", gap:8, marginTop:10}}>{gallery.map((src,i)=>(<button key={i} className="btn" onClick={()=>setActive(i)} style={{padding:0, borderRadius:12, overflow:"hidden", border:i===active?`2.5px solid ${C.coral}`:`2.5px solid transparent`, flex:1, lineHeight:0}}><img src={src} onError={onImgError} alt={`${p.name} ${i+1}`} style={{width:"100%", height:72, objectFit:"cover", opacity:i===active?1:.7}}/></button>))}</div>}
        </div>
        <div>
          <h1 className="serif" style={{fontSize:30, fontWeight:600, margin:"0 0 4px"}}>{p.name}, {p.age}</h1>
          <span style={{display:"inline-flex", alignItems:"center", gap:6, color:C.green, fontSize:13.5, fontWeight:700, marginBottom:20}}><BadgeCheck size={16}/> Approved by {churchName(p.churchCode)} administration</span>
          <div style={{border:`1px solid ${C.line}`, borderRadius:16, overflow:"hidden", marginBottom:22}}>{rows.map(([Icon,k,v],i)=>(<div key={k} style={{display:"flex", gap:12, padding:"13px 16px", borderBottom:i<rows.length-1?`1px solid ${C.cloud}`:"none", alignItems:"center"}}><Icon size={17} color={C.slate}/><span style={{fontSize:13.5, color:C.slate, width:110, flexShrink:0}}>{k}</span><span style={{fontSize:14.5, fontWeight:500}}>{v}</span></div>))}</div>
          <ContactBox p={p} requestContact={requestContact} grantContact={grantContact}/>
        </div>
      </div>
      <style>{`@media(min-width:680px){ [data-detail]{grid-template-columns:340px 1fr; align-items:start;} }`}</style>
    </main>
  );
}
function ContactBox({ p, requestContact, grantContact }) {
  if (p.contactStatus===CONTACT.GRANTED) return (<div style={{background:"#F0FAF4", border:`1px solid #BFE6CF`, borderRadius:16, padding:"18px 20px"}}><div style={{display:"flex", alignItems:"center", gap:10, color:C.green, fontWeight:700, marginBottom:6}}><Phone size={18}/> Mobile number unlocked</div><div style={{fontSize:22, fontWeight:700}}>+91 {p.mobile}</div><p style={{fontSize:13, color:C.slate, margin:"8px 0 0"}}>Shared with mutual consent. Please be respectful.</p></div>);
  if (p.contactStatus===CONTACT.REQUESTED) return (<div style={{background:"#FFF8EC", border:`1px solid #F0D9A8`, borderRadius:16, padding:"18px 20px"}}><div style={{display:"flex", alignItems:"center", gap:10, color:C.amber, fontWeight:700, marginBottom:6}}><Clock size={18}/> Request pending consent</div><p style={{fontSize:13.5, color:C.slate, margin:"0 0 14px"}}>You asked to view this number. It unlocks only when they agree. (Demo: tap to simulate their consent.)</p><button className="btn" onClick={()=>grantContact(p.id)} style={{background:C.green, color:"#fff", padding:"11px 18px", borderRadius:22, fontSize:14}}>Simulate consent →</button></div>);
  return (<div style={{background:C.cloud, border:`1px solid ${C.line}`, borderRadius:16, padding:"18px 20px"}}><div style={{display:"flex", alignItems:"center", gap:10, color:C.ink, fontWeight:700, marginBottom:6}}><Lock size={18}/> Mobile number is private</div><p style={{fontSize:13.5, color:C.slate, margin:"0 0 14px"}}>Numbers are never public. Send a request — it's shared only if they consent.</p><button className="btn" onClick={()=>requestContact(p.id)} style={{background:C.coral, color:"#fff", padding:"11px 18px", borderRadius:22, fontSize:14}}>Request mobile number</button></div>);
}

// ---- Register ----------------------------------------------
function Register({ addProfile, churches }) {
  const empty={ name:"", mobile:"", email:"", parentsName:"", occupation:"", qualification:QUALIFICATIONS[0], salaryRange:SALARY_RANGES[0], churchCode:churches[0].code, gender:"Female", age:"" };
  const [f,setF]=useState(empty); const [err,setErr]=useState({});
  const set=(k,v)=>setF(s=>({...s,[k]:v}));
  const submit=()=>{ const e={};
    if(!f.name.trim())e.name="Please enter your full name.";
    if(!/^\d[\d ]{8,}$/.test(f.mobile.trim()))e.mobile="Enter a valid mobile number.";
    if(!/^\S+@\S+\.\S+$/.test(f.email.trim()))e.email="Enter a valid email.";
    if(!f.parentsName.trim())e.parentsName="Please enter parents' name.";
    if(!f.occupation.trim())e.occupation="Please enter occupation.";
    if(!f.age||+f.age<18)e.age="Age must be 18+.";
    setErr(e); if(Object.keys(e).length===0) addProfile({...f, age:+f.age});
  };
  return (
    <main style={{maxWidth:640, margin:"0 auto", padding:"40px 20px 64px"}}>
      <h1 className="serif" style={{fontSize:30, fontWeight:600, margin:"0 0 6px"}}>Register your profile</h1>
      <p style={{color:C.slate, margin:"0 0 8px"}}>Your profile stays hidden until your church administration approves it.</p>
      <div style={{display:"inline-flex", alignItems:"center", gap:8, background:C.tint, color:C.coral, fontSize:13, fontWeight:600, padding:"8px 14px", borderRadius:20, marginBottom:28}}><Church size={15}/> Need a church code? Ask your church office.</div>
      <div style={{display:"grid", gap:18}}>
        <Field label="Full name" err={err.name}><input style={inp} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Mary Joseph"/></Field>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}><Field label="Mobile number" err={err.mobile}><input style={inp} value={f.mobile} onChange={e=>set("mobile",e.target.value)} placeholder="98840 11223"/></Field><Field label="Age" err={err.age}><input style={inp} type="number" value={f.age} onChange={e=>set("age",e.target.value)} placeholder="26"/></Field></div>
        <Field label="Email" err={err.email}><input style={inp} value={f.email} onChange={e=>set("email",e.target.value)} placeholder="you@example.com"/></Field>
        <Field label="Parents' name" err={err.parentsName}><input style={inp} value={f.parentsName} onChange={e=>set("parentsName",e.target.value)} placeholder="Mr. & Mrs. ..."/></Field>
        <Field label="Occupation" err={err.occupation}><input style={inp} value={f.occupation} onChange={e=>set("occupation",e.target.value)} placeholder="e.g. Software Engineer"/></Field>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}><Field label="Qualification"><select style={inp} value={f.qualification} onChange={e=>set("qualification",e.target.value)}>{QUALIFICATIONS.map(q=><option key={q}>{q}</option>)}</select></Field><Field label="Salary range"><select style={inp} value={f.salaryRange} onChange={e=>set("salaryRange",e.target.value)}>{SALARY_RANGES.map(s=><option key={s}>{s}</option>)}</select></Field></div>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}><Field label="Gender"><select style={inp} value={f.gender} onChange={e=>set("gender",e.target.value)}><option>Female</option><option>Male</option></select></Field><Field label="Church"><select style={inp} value={f.churchCode} onChange={e=>set("churchCode",e.target.value)}>{churches.map(c=><option key={c.code} value={c.code}>{c.name} — {c.district}</option>)}</select></Field></div>
        <button className="btn" onClick={submit} style={{background:C.coral, color:"#fff", padding:"15px", borderRadius:14, fontSize:16, marginTop:8}}>Submit for approval</button>
        <p style={{fontSize:12.5, color:C.slate, textAlign:"center", margin:0}}>After submitting, a member login is created with password <strong>demo</strong>.</p>
      </div>
    </main>
  );
}
const inp={ width:"100%", padding:"12px 14px", borderRadius:12, border:`1px solid ${C.line}`, fontSize:15, color:C.ink, background:"#fff", fontFamily:"inherit" };
function Field({ label, err, children }) { return <label style={{display:"block"}}><span style={{display:"block", fontSize:13, fontWeight:600, color:C.ink, marginBottom:7}}>{label}</span>{children}{err && <span style={{display:"block", fontSize:12.5, color:C.coral, marginTop:5}}>{err}</span>}</label>; }

// ---- Login -------------------------------------------------
function Login({ login, go }) {
  const [email,setEmail]=useState(""); const [pw,setPw]=useState("");
  const quick=[["Super admin","super@lovelybells.app",Crown],["Diocese (view all)","central@diocese.app",Building2],["Church admin","admin@stgeorges.app",Church],["Member","ananya.d@example.com",Users]];
  return (
    <main style={{maxWidth:420, margin:"0 auto", padding:"44px 20px 64px"}}>
      <div style={{textAlign:"center", marginBottom:26}}><div style={{width:52, height:52, borderRadius:14, background:C.coral, display:"grid", placeItems:"center", margin:"0 auto 14px"}}><Lock size={24} color="#fff"/></div><h1 className="serif" style={{fontSize:28, fontWeight:600, margin:"0 0 4px"}}>Sign in</h1><p style={{color:C.slate, margin:0, fontSize:14.5}}>Members, church administration, diocese & platform office.</p></div>
      <div style={{display:"grid", gap:14}}>
        <Field label="Email"><input style={inp} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></Field>
        <Field label="Password"><input style={inp} type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="demo"/></Field>
        <button className="btn" onClick={()=>login(email,pw)} style={{background:C.coral, color:"#fff", padding:"14px", borderRadius:12, fontSize:16, marginTop:4}}>Sign in</button>
      </div>
      <p style={{textAlign:"center", color:C.slate, fontSize:14, margin:"22px 0 10px"}}>New here? <button className="btn" onClick={()=>go("register")} style={{background:"none", color:C.coral, fontSize:14, textDecoration:"underline", padding:0}}>Register as a member</button></p>
      <div style={{borderTop:`1px solid ${C.line}`, marginTop:18, paddingTop:18}}>
        <p style={{fontSize:12, fontWeight:700, color:C.slate, textTransform:"uppercase", letterSpacing:".06em", margin:"0 0 10px"}}>Demo logins (password: demo)</p>
        <div style={{display:"grid", gap:8}}>{quick.map(([label,em,Icon])=>(<button key={em} className="btn" onClick={()=>{setEmail(em);setPw("demo");}} style={{display:"flex", alignItems:"center", gap:10, background:C.cloud, border:`1px solid ${C.line}`, padding:"11px 14px", borderRadius:12, fontSize:13.5, color:C.ink, textAlign:"left"}}><Icon size={16} color={C.coral}/> <span style={{fontWeight:600}}>{label}</span> <span style={{color:C.slate, marginLeft:"auto", fontSize:12}}>{em}</span></button>))}</div>
      </div>
    </main>
  );
}
function GateToLogin({ go }) { return (<main style={{maxWidth:440, margin:"0 auto", padding:"60px 20px", textAlign:"center"}}><ShieldQuestion size={40} color={C.line} style={{margin:"0 auto 14px", display:"block"}}/><h1 className="serif" style={{fontSize:26, fontWeight:600, margin:"0 0 8px"}}>Please sign in</h1><p style={{color:C.slate, margin:"0 0 20px"}}>The console is only available to signed-in administration accounts.</p><button className="btn" onClick={()=>go("login")} style={{background:C.coral, color:"#fff", padding:"13px 26px", borderRadius:24, fontSize:15}}>Go to sign in</button></main>); }

// ---- Console (role-scoped) ---------------------------------
function Console({ session, profiles, churches, dioceses, accounts, approve, reject, addChurch, addDiocese, addAccount }) {
  if (session.role===ROLE.SUPER)   return <SuperConsole profiles={profiles} churches={churches} dioceses={dioceses} accounts={accounts} addChurch={addChurch} addDiocese={addDiocese} addAccount={addAccount}/>;
  if (session.role===ROLE.DIOCESE) return <DioceseConsole session={session} profiles={profiles} churches={churches}/>;
  if (session.role===ROLE.CHURCH)  return <ChurchConsole session={session} profiles={profiles} approve={approve} reject={reject}/>;
  return null;
}
function RoleBanner({ icon:Icon, title, subtitle, color }) { return (<div style={{display:"flex", alignItems:"center", gap:13, background:C.cloud, border:`1px solid ${C.line}`, borderRadius:16, padding:"16px 18px", marginBottom:26}}><div style={{width:44, height:44, borderRadius:12, background:(color||C.coral)+"1A", display:"grid", placeItems:"center", flexShrink:0}}><Icon size={22} color={color||C.coral}/></div><div><div style={{fontWeight:700, fontSize:16}}>{title}</div><div style={{fontSize:13.5, color:C.slate}}>{subtitle}</div></div></div>); }
function Stat({ n, label, color }) { return <div style={{border:`1px solid ${C.line}`, borderRadius:16, padding:"18px 16px", textAlign:"center"}}><div className="serif" style={{fontSize:32, fontWeight:600, color}}>{n}</div><div style={{fontSize:13, color:C.slate, marginTop:2}}>{label}</div></div>; }
function Chip({ active, onClick, children }) { return <button className="btn" onClick={onClick} style={{background:active?C.ink:"#fff", color:active?"#fff":C.slate, border:`1px solid ${active?C.ink:C.line}`, padding:"8px 14px", borderRadius:20, fontSize:13, fontWeight:600}}>{children}</button>; }
function StatusPill({ status }) { const map={ [STATUS.APPROVED]:[C.green,"Live"], [STATUS.PENDING]:[C.amber,"Pending"], [STATUS.REJECTED]:[C.slate,"Rejected"] }; const [col,label]=map[status]||[C.slate,status]; return <span style={{background:col+"1A", color:col, fontSize:12, fontWeight:700, padding:"5px 12px", borderRadius:16, flexShrink:0}}>{label}</span>; }

function ChurchConsole({ session, profiles, approve, reject }) {
  const mine=profiles.filter(p=>p.churchCode===session.churchCode);
  const pending=mine.filter(p=>p.status===STATUS.PENDING), approved=mine.filter(p=>p.status===STATUS.APPROVED), rejected=mine.filter(p=>p.status===STATUS.REJECTED);
  return (
    <main style={{maxWidth:1000, margin:"0 auto", padding:"32px 20px 64px"}}>
      <RoleBanner icon={Church} title={churchName(session.churchCode)+" — administration console"} subtitle={`${churchDistrict(session.churchCode)} · ${dioceseName(churchDiocese(session.churchCode))} · you manage only this church`}/>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:30}}><Stat n={pending.length} label="Pending review" color={C.amber}/><Stat n={approved.length} label="Live profiles" color={C.green}/><Stat n={rejected.length} label="Rejected" color={C.slate}/></div>
      <h2 style={{fontSize:18, fontWeight:700, margin:"0 0 14px", display:"flex", alignItems:"center", gap:8}}><Clock size={18} color={C.amber}/> Awaiting your approval</h2>
      {pending.length===0 && <p style={{color:C.slate, padding:"8px 0 24px"}}>All caught up — no profiles waiting.</p>}
      <div style={{display:"grid", gap:14, marginBottom:36}}>{pending.map(p=>(<div key={p.id} style={{display:"flex", gap:16, alignItems:"center", border:`1px solid ${C.line}`, borderRadius:16, padding:14, flexWrap:"wrap"}}><img src={p.photo} onError={onImgError} alt={p.name} style={{width:64, height:64, borderRadius:12, objectFit:"cover"}}/><div style={{flex:1, minWidth:180}}><div style={{fontWeight:700, fontSize:16}}>{p.name}, {p.age}</div><div style={{fontSize:13.5, color:C.slate}}>{p.occupation} · {p.qualification}</div><div style={{fontSize:13, color:C.slate, marginTop:2}}>Parents: {p.parentsName}</div></div><div style={{display:"flex", gap:9}}><button className="btn" onClick={()=>approve(p.id)} style={{background:C.green, color:"#fff", padding:"10px 16px", borderRadius:22, fontSize:14, display:"flex", alignItems:"center", gap:6}}><CheckCircle2 size={16}/> Approve</button><button className="btn" onClick={()=>reject(p.id)} style={{background:"#fff", color:C.coral, border:`1px solid ${C.coral}`, padding:"10px 16px", borderRadius:22, fontSize:14, display:"flex", alignItems:"center", gap:6}}><XCircle size={16}/> Reject</button></div></div>))}</div>
      <h2 style={{fontSize:18, fontWeight:700, margin:"0 0 14px", display:"flex", alignItems:"center", gap:8}}><BadgeCheck size={18} color={C.green}/> Live profiles</h2>
      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12}}>{approved.map(p=>(<div key={p.id} style={{display:"flex", gap:11, alignItems:"center", border:`1px solid ${C.line}`, borderRadius:14, padding:11}}><img src={p.photo} onError={onImgError} alt={p.name} style={{width:46, height:46, borderRadius:10, objectFit:"cover"}}/><div><div style={{fontWeight:600, fontSize:14.5}}>{p.name}</div><div style={{fontSize:12.5, color:C.slate}}>{p.occupation}</div></div></div>))}{approved.length===0 && <p style={{color:C.slate}}>No live profiles yet.</p>}</div>
    </main>
  );
}

function DioceseConsole({ session, profiles, churches }) {
  const myChurches=churches.filter(c=>c.dioceseId===session.dioceseId);
  const codes=myChurches.map(c=>c.code);
  const inDiocese=profiles.filter(p=>codes.includes(p.churchCode));
  const [filter,setFilter]=useState("All");
  const shown=filter==="All"?inDiocese:inDiocese.filter(p=>p.churchCode===filter);
  return (
    <main style={{maxWidth:1000, margin:"0 auto", padding:"32px 20px 64px"}}>
      <RoleBanner icon={Building2} color={C.blue} title={dioceseName(session.dioceseId)+" — diocese overview"} subtitle={`View-only across ${myChurches.length} churches · approvals are handled by each church administration`}/>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:26}}><Stat n={inDiocese.filter(p=>p.status===STATUS.APPROVED).length} label="Live profiles" color={C.green}/><Stat n={inDiocese.filter(p=>p.status===STATUS.PENDING).length} label="Pending (at churches)" color={C.amber}/><Stat n={myChurches.length} label="Churches" color={C.blue}/></div>
      <div style={{display:"flex", gap:8, flexWrap:"wrap", marginBottom:18}}><Chip active={filter==="All"} onClick={()=>setFilter("All")}>All churches</Chip>{myChurches.map(c=><Chip key={c.code} active={filter===c.code} onClick={()=>setFilter(c.code)}>{c.name}</Chip>)}</div>
      <div style={{display:"flex", alignItems:"center", gap:8, fontSize:13, color:C.blue, background:C.blue+"12", padding:"10px 14px", borderRadius:12, marginBottom:18}}><Eye size={15}/> Read-only view. The diocese cannot approve or edit profiles.</div>
      <div style={{display:"grid", gap:10}}>{shown.map(p=>(<div key={p.id} style={{display:"flex", gap:14, alignItems:"center", border:`1px solid ${C.line}`, borderRadius:14, padding:12}}><img src={p.photo} onError={onImgError} alt={p.name} style={{width:54, height:54, borderRadius:11, objectFit:"cover"}}/><div style={{flex:1, minWidth:0}}><div style={{fontWeight:700, fontSize:15}}>{p.name}, {p.age}</div><div style={{fontSize:13, color:C.slate}}>{p.occupation} · {churchName(p.churchCode)}</div></div><StatusPill status={p.status}/></div>))}</div>
    </main>
  );
}

function SuperConsole({ profiles, churches, dioceses, accounts, addChurch, addDiocese, addAccount }) {
  const [tab,setTab]=useState("churches");
  return (
    <main style={{maxWidth:1000, margin:"0 auto", padding:"32px 20px 64px"}}>
      <RoleBanner icon={Crown} color={C.gold} title="Platform office — super admin" subtitle="Register churches & dioceses, and create administration accounts."/>
      <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:26}}><Stat n={dioceses.length} label="Dioceses" color={C.blue}/><Stat n={churches.length} label="Churches" color={C.coral}/><Stat n={accounts.filter(a=>a.role!==ROLE.MEMBER).length} label="Admin accounts" color={C.gold}/><Stat n={profiles.length} label="Total profiles" color={C.green}/></div>
      <div style={{display:"flex", gap:8, marginBottom:22, flexWrap:"wrap"}}>{[["churches","Churches"],["dioceses","Dioceses"],["accounts","Accounts"]].map(([k,l])=>(<Chip key={k} active={tab===k} onClick={()=>setTab(k)}>{l}</Chip>))}</div>
      {tab==="churches" && <ChurchAdminPanel churches={churches} dioceses={dioceses} addChurch={addChurch}/>}
      {tab==="dioceses" && <DioceseAdminPanel dioceses={dioceses} churches={churches} addDiocese={addDiocese}/>}
      {tab==="accounts" && <AccountAdminPanel accounts={accounts} churches={churches} dioceses={dioceses} addAccount={addAccount}/>}
    </main>
  );
}
function ChurchAdminPanel({ churches, dioceses, addChurch }) {
  const [f,setF]=useState({ code:"", name:"", district:"", dioceseId:dioceses[0]?.id||"" });
  const set=(k,v)=>setF(s=>({...s,[k]:v}));
  const submit=()=>{ if(!f.code.trim()||!f.name.trim())return; addChurch({...f}); setF({code:"",name:"",district:"",dioceseId:dioceses[0]?.id||""}); };
  return (
    <div>
      <div style={{background:C.cloud, border:`1px solid ${C.line}`, borderRadius:16, padding:18, marginBottom:24}}>
        <h3 style={{margin:"0 0 14px", fontSize:15, fontWeight:700, display:"flex", alignItems:"center", gap:8}}><Plus size={16} color={C.coral}/> Register a new church</h3>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}><Field label="Church code"><input style={inp} value={f.code} onChange={e=>set("code",e.target.value)} placeholder="CSI-CHN-002"/></Field><Field label="Church name"><input style={inp} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Emmanuel Church"/></Field><Field label="District"><input style={inp} value={f.district} onChange={e=>set("district",e.target.value)} placeholder="Chennai"/></Field><Field label="Diocese"><select style={inp} value={f.dioceseId} onChange={e=>set("dioceseId",e.target.value)}>{dioceses.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></Field></div>
        <button className="btn" onClick={submit} style={{background:C.coral, color:"#fff", padding:"12px 20px", borderRadius:12, fontSize:14.5, marginTop:14}}>Register church</button>
      </div>
      <div style={{display:"grid", gap:10}}>{churches.map(c=>(<div key={c.code} style={{display:"flex", gap:13, alignItems:"center", border:`1px solid ${C.line}`, borderRadius:14, padding:13}}><div style={{width:40, height:40, borderRadius:10, background:C.tint, display:"grid", placeItems:"center", flexShrink:0}}><Church size={19} color={C.coral}/></div><div style={{flex:1, minWidth:0}}><div style={{fontWeight:700, fontSize:15}}>{c.name}</div><div style={{fontSize:13, color:C.slate}}>{c.code} · {c.district} · {dioceseName(c.dioceseId)}</div></div></div>))}</div>
    </div>
  );
}
function DioceseAdminPanel({ dioceses, churches, addDiocese }) {
  const [f,setF]=useState({ id:"", name:"" });
  const set=(k,v)=>setF(s=>({...s,[k]:v}));
  const submit=()=>{ if(!f.id.trim()||!f.name.trim())return; addDiocese({...f}); setF({id:"",name:""}); };
  return (
    <div>
      <div style={{background:C.cloud, border:`1px solid ${C.line}`, borderRadius:16, padding:18, marginBottom:24}}>
        <h3 style={{margin:"0 0 14px", fontSize:15, fontWeight:700, display:"flex", alignItems:"center", gap:8}}><Plus size={16} color={C.blue}/> Create a new diocese</h3>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}><Field label="Diocese ID"><input style={inp} value={f.id} onChange={e=>set("id",e.target.value)} placeholder="DIO-TN-N"/></Field><Field label="Diocese name"><input style={inp} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Northern Diocese"/></Field></div>
        <button className="btn" onClick={submit} style={{background:C.blue, color:"#fff", padding:"12px 20px", borderRadius:12, fontSize:14.5, marginTop:14}}>Create diocese</button>
      </div>
      <div style={{display:"grid", gap:10}}>{dioceses.map(d=>{ const count=churches.filter(c=>c.dioceseId===d.id).length; return (<div key={d.id} style={{display:"flex", gap:13, alignItems:"center", border:`1px solid ${C.line}`, borderRadius:14, padding:13}}><div style={{width:40, height:40, borderRadius:10, background:C.blue+"14", display:"grid", placeItems:"center", flexShrink:0}}><Building2 size={19} color={C.blue}/></div><div style={{flex:1, minWidth:0}}><div style={{fontWeight:700, fontSize:15}}>{d.name}</div><div style={{fontSize:13, color:C.slate}}>{d.id} · {count} {count===1?"church":"churches"}</div></div></div>); })}</div>
    </div>
  );
}
function AccountAdminPanel({ accounts, churches, dioceses, addAccount }) {
  const [f,setF]=useState({ role:ROLE.CHURCH, email:"", name:"", churchCode:churches[0]?.code||"", dioceseId:dioceses[0]?.id||"" });
  const set=(k,v)=>setF(s=>({...s,[k]:v}));
  const submit=()=>{ if(!f.email.trim()||!f.name.trim())return; const acc={ id:"a-"+Date.now(), role:f.role, email:f.email.trim(), password:"demo", name:f.name.trim() }; if(f.role===ROLE.CHURCH)acc.churchCode=f.churchCode; if(f.role===ROLE.DIOCESE)acc.dioceseId=f.dioceseId; addAccount(acc); setF(s=>({...s,email:"",name:""})); };
  const staff=accounts.filter(a=>a.role!==ROLE.MEMBER);
  const roleLabel={ [ROLE.SUPER]:"Super admin", [ROLE.DIOCESE]:"Diocese", [ROLE.CHURCH]:"Church admin" };
  return (
    <div>
      <div style={{background:C.cloud, border:`1px solid ${C.line}`, borderRadius:16, padding:18, marginBottom:24}}>
        <h3 style={{margin:"0 0 14px", fontSize:15, fontWeight:700, display:"flex", alignItems:"center", gap:8}}><Plus size={16} color={C.gold}/> Create an administration account</h3>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}><Field label="Role"><select style={inp} value={f.role} onChange={e=>set("role",e.target.value)}><option value={ROLE.CHURCH}>Church admin</option><option value={ROLE.DIOCESE}>Diocese</option></select></Field><Field label="Name"><input style={inp} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Emmanuel Church Admin"/></Field><Field label="Email"><input style={inp} value={f.email} onChange={e=>set("email",e.target.value)} placeholder="admin@church.app"/></Field>{f.role===ROLE.CHURCH?<Field label="Church"><select style={inp} value={f.churchCode} onChange={e=>set("churchCode",e.target.value)}>{churches.map(c=><option key={c.code} value={c.code}>{c.name}</option>)}</select></Field>:<Field label="Diocese"><select style={inp} value={f.dioceseId} onChange={e=>set("dioceseId",e.target.value)}>{dioceses.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>}</div>
        <button className="btn" onClick={submit} style={{background:C.gold, color:"#fff", padding:"12px 20px", borderRadius:12, fontSize:14.5, marginTop:14}}>Create account · password "demo"</button>
      </div>
      <div style={{display:"grid", gap:10}}>{staff.map(a=>(<div key={a.id} style={{display:"flex", gap:13, alignItems:"center", border:`1px solid ${C.line}`, borderRadius:14, padding:13}}><div style={{width:40, height:40, borderRadius:10, background:C.gold+"18", display:"grid", placeItems:"center", flexShrink:0}}>{a.role===ROLE.SUPER?<Crown size={18} color={C.gold}/>:a.role===ROLE.DIOCESE?<Building2 size={18} color={C.blue}/>:<Church size={18} color={C.coral}/>}</div><div style={{flex:1, minWidth:0}}><div style={{fontWeight:700, fontSize:14.5}}>{a.name}</div><div style={{fontSize:12.5, color:C.slate}}>{a.email} · {roleLabel[a.role]}{a.churchCode?` · ${churchName(a.churchCode)}`:""}{a.dioceseId?` · ${dioceseName(a.dioceseId)}`:""}</div></div></div>))}</div>
    </div>
  );
}

// ---- Footer ------------------------------------------------
function Footer({ go }) {
  return (
    <footer style={{borderTop:`1px solid ${C.line}`, background:C.cloud, padding:"34px 20px"}}>
      <div style={{maxWidth:1180, margin:"0 auto", display:"flex", justifyContent:"space-between", gap:20, flexWrap:"wrap", alignItems:"center"}}>
        <div style={{display:"flex", alignItems:"center", gap:9}}><LogoMark size={30} radius={9}/><span className="serif" style={{fontSize:19, fontWeight:600}}>Lovely Bells</span></div>
        <div style={{display:"flex", gap:18, fontSize:14, color:C.slate, flexWrap:"wrap"}}><button className="btn" onClick={()=>go("browse")} style={{background:"none", color:C.slate}}>Browse</button><button className="btn" onClick={()=>go("register")} style={{background:"none", color:C.slate}}>Register</button><button className="btn" onClick={()=>go("login")} style={{background:"none", color:C.slate}}>Sign in</button></div>
        <div style={{fontSize:13, color:C.slate}}>Demo · church-verified matrimony</div>
      </div>
    </footer>
  );
}
