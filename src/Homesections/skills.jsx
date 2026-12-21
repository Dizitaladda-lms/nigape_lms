"use client";
import { useState } from "react";

const jobs = [
  { title:"Prompt Engineer", cat:"Core AI", inr:"₹8L – ₹28L", usd:"$80K – $175K", pop:94, demand:"Explosive", growth:340, skills:["ChatGPT","Claude","LangChain","Gemini"] },
  { title:"LLM Fine-tuning Engineer", cat:"Core AI", inr:"₹14L – ₹40L", usd:"$120K – $250K", pop:88, demand:"Very High", growth:290, skills:["LoRA","QLoRA","Hugging Face","PEFT"] },
  { title:"Generative AI Developer", cat:"Engineering", inr:"₹10L – ₹35L", usd:"$100K – $200K", pop:90, demand:"Explosive", growth:320, skills:["RAG","LangChain","Vector DBs","APIs"] },
  { title:"ML Engineer", cat:"Engineering", inr:"₹12L – ₹45L", usd:"$110K – $220K", pop:91, demand:"Very High", growth:210, skills:["PyTorch","TensorFlow","Python","MLOps"] },
  { title:"AI/ML Researcher", cat:"Research", inr:"₹15L – ₹60L", usd:"$130K – $300K", pop:78, demand:"High", growth:180, skills:["Transformers","RLHF","CUDA","Papers"] },
  { title:"AI Product Manager", cat:"Product", inr:"₹18L – ₹50L", usd:"$140K – $260K", pop:82, demand:"High", growth:160, skills:["Roadmapping","AI Ethics","GPT APIs","Analytics"] },
  { title:"AI Data Scientist", cat:"Data", inr:"₹9L – ₹32L", usd:"$90K – $180K", pop:86, demand:"High", growth:140, skills:["Pandas","SQL","Scikit-learn","Tableau"] },
  { title:"NLP Engineer", cat:"Engineering", inr:"₹10L – ₹36L", usd:"$100K – $195K", pop:80, demand:"High", growth:150, skills:["BERT","SpaCy","Transformers","NLTK"] },
  { title:"Computer Vision Engineer", cat:"Engineering", inr:"₹11L – ₹38L", usd:"$105K – $210K", pop:75, demand:"Steady", growth:120, skills:["OpenCV","YOLO","Diffusion Models","GANs"] },
  { title:"AI Ethics & Policy Lead", cat:"Strategy", inr:"₹20L – ₹55L", usd:"$150K – $280K", pop:65, demand:"Emerging", growth:190, skills:["Policy","Bias Auditing","Governance","Research"] },
];

const demandCfg = {
  "Explosive":  { bg:"#6d28d9",  border:"#6d28d9",  color:"#ffffff", pulse:true  },
  "Very High":  { bg:"#f3e8ff", border:"#d8b4fe", color:"#6d28d9", pulse:false },
  "High":       { bg:"#ede9fe", border:"#c4b5fd", color:"#4c1d95", pulse:false },
  "Steady":     { bg:"#f1f5f9", border:"#cbd5e1", color:"#334155", pulse:false },
  "Emerging":   { bg:"#f3e8ff", border:"#d8b4fe", color:"#6d28d9", pulse:false },
};

const catColor = {
  "Core AI":     ["#f3e8ff", "#d8b4fe", "#6d28d9"],
  "Engineering": ["#ede9fe", "#c4b5fd", "#4c1d95"],
  "Research":    ["#fae8ff", "#e9d5ff", "#7e22ce"],
  "Product":     ["#f3e8ff", "#d8b4fe", "#6d28d9"],
  "Data":        ["#e0e7ff", "#c7d2fe", "#3730a3"],
  "Strategy":    ["#f1f5f9", "#cbd5e1", "#334155"],
};

const cats = ["All","Core AI","Engineering","Research","Product","Data","Strategy"];

function barGradient(pop) {
  if (pop >= 88) return "linear-gradient(90deg,#7c3aed,#6d28d9)";
  if (pop >= 78) return "linear-gradient(90deg,#a78bfa,#7c3aed)";
  return "linear-gradient(90deg,#c4b5fd,#8b5cf6)";
}

export default function AIJobsSection() {
  const [sortKey, setSortKey] = useState("popularity");
  const [filter, setFilter] = useState("All");

  const sorted = [...jobs]
    .filter(j => filter === "All" || j.cat === filter)
    .sort((a, b) => {
      if (sortKey === "popularity") return b.pop - a.pop;
      if (sortKey === "growth")     return b.growth - a.growth;
      if (sortKey === "salary")     return parseInt(b.inr.replace(/[^0-9]/g,"")) - parseInt(a.inr.replace(/[^0-9]/g,""));
      return 0;
    });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        .ns-wrap { background:#ffffff; border-radius:24px; overflow:hidden; font-family:'Poppins',sans-serif; border:1px solid #e9d5ff; box-shadow:0 16px 40px rgba(109,40,217,0.08); }
        .ns-hero { background:linear-gradient(135deg,#f5f0ff 0%,#ffffff 70%); padding:36px 32px 28px; border-bottom:1px solid #ede9fe; position:relative; overflow:hidden; }
        .ns-badge { display:inline-flex; align-items:center; gap:7px; background:#f3e8ff; border:1px solid #d8b4fe; border-radius:100px; padding:5px 14px; font-size:11px; letter-spacing:1.8px; text-transform:uppercase; color:#6d28d9; font-family:'JetBrains Mono',monospace; font-weight:700; margin-bottom:18px; }
        .ns-dot { width:6px; height:6px; border-radius:50%; background:#6d28d9; animation:ns-blink 1.4s ease-in-out infinite; }
        @keyframes ns-blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        .ns-h1 { font-family:'Poppins',sans-serif; font-size:clamp(24px,4vw,34px); font-weight:800; color:#14122b; letter-spacing:-0.5px; line-height:1.15; margin-bottom:10px; }
        .ns-h1 span { color:#6d28d9; }
        .ns-sub { font-size:13px; color:#4b4866; line-height:1.65; max-width:500px; font-family:'Poppins',sans-serif; }
        .ns-stats { display:flex; border-bottom:1px solid #ede9fe; background:#faf8ff; }
        .ns-stat { flex:1; padding:16px 20px; text-align:center; border-right:1px solid #ede9fe; }
        .ns-stat:last-child { border-right:none; }
        .ns-sn { font-family:'Poppins',sans-serif; font-size:18px; font-weight:800; color:#6d28d9; }
        .ns-sl { font-size:10px; letter-spacing:1.2px; text-transform:uppercase; color:#64748b; font-family:'JetBrains Mono',monospace; margin-top:3px; font-weight:600; }
        .ns-ctrl { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:14px 28px; border-bottom:1px solid #ede9fe; background:#ffffff; }
        .ns-pills { display:flex; gap:6px; flex-wrap:wrap; }
        .ns-pill { padding:5px 13px; border-radius:100px; border:1px solid #ddd6fe; background:#ffffff; color:#4b4866; font-size:11px; font-family:'JetBrains Mono',monospace; font-weight:600; cursor:pointer; transition:all 0.18s; }
        .ns-pill:hover { border-color:#6d28d9; color:#6d28d9; }
        .ns-pill.on { background:#6d28d9; border-color:#6d28d9; color:#ffffff; }
        .ns-sorts { display:flex; gap:6px; align-items:center; }
        .ns-slbl { font-size:10px; letter-spacing:1px; text-transform:uppercase; color:#64748b; font-family:'JetBrains Mono',monospace; font-weight:600; }
        .ns-sbtn { padding:5px 11px; border-radius:7px; border:1px solid #ddd6fe; background:#faf8ff; color:#4b4866; font-size:11px; font-family:'JetBrains Mono',monospace; font-weight:600; cursor:pointer; transition:all 0.18s; }
        .ns-sbtn.on { border-color:#6d28d9; background:#6d28d9; color:#ffffff; }
        .ns-tbl { overflow-x:auto; background:#ffffff; }
        .ns-tbl table { width:100%; border-collapse:collapse; min-width:820px; }
        .ns-tbl thead tr { background:#f5f0ff; border-bottom:1px solid #e9d5ff; }
        .ns-tbl th { padding:12px 16px; font-size:10px; letter-spacing:1.6px; text-transform:uppercase; color:#4b4866; font-family:'JetBrains Mono',monospace; font-weight:700; text-align:left; white-space:nowrap; }
        .ns-tbl th:first-child { padding-left:28px; } .ns-tbl th:last-child { padding-right:28px; }
        .ns-tbl tbody tr { border-bottom:1px solid #f3e8ff; transition:background 0.15s; }
        .ns-tbl tbody tr:last-child { border-bottom:none; }
        .ns-tbl tbody tr:hover { background:#faf8ff; }
        .ns-tbl td { padding:15px 16px; vertical-align:middle; font-family:'Poppins',sans-serif; }
        .ns-tbl td:first-child { padding-left:28px; } .ns-tbl td:last-child { padding-right:28px; }
        .ns-rank { font-family:'JetBrains Mono',monospace; font-size:11px; color:#64748b; font-weight:600; }
        .ns-jname { font-size:14px; font-weight:700; color:#14122b; margin-bottom:4px; font-family:'Poppins',sans-serif; }
        .ns-jcat { display:inline-block; font-size:9.5px; padding:2px 8px; border-radius:100px; font-family:'JetBrains Mono',monospace; font-weight:600; }
        .ns-inr { font-size:13px; font-weight:700; color:#14122b; font-family:'Poppins',sans-serif; margin-bottom:2px; }
        .ns-usd { font-size:10.5px; color:#64748b; font-family:'JetBrains Mono',monospace; }
        .ns-pbar { display:flex; align-items:center; gap:8px; }
        .ns-pbg { flex:1; height:6px; border-radius:100px; background:#ede9fe; overflow:hidden; min-width:70px; }
        .ns-pfill { height:100%; border-radius:100px; }
        .ns-pnum { font-family:'JetBrains Mono',monospace; font-size:12px; color:#2e2a4a; font-weight:600; min-width:30px; text-align:right; }
        .ns-dbadge { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:100px; font-size:10.5px; font-family:'Poppins',sans-serif; font-weight:600; }
        .ns-ddot { width:5px; height:5px; border-radius:50%; display:inline-block; }
        .ns-grow { font-family:'Poppins',sans-serif; font-size:13px; font-weight:700; color:#6d28d9; }
        .ns-stags { display:flex; gap:4px; flex-wrap:wrap; }
        .ns-stag { font-size:10px; padding:3px 8px; border-radius:6px; background:#f5f0ff; border:1px solid #ddd6fe; color:#3b3759; font-family:'JetBrains Mono',monospace; font-weight:600; white-space:nowrap; }
        .ns-footer { padding:14px 32px; text-align:center; font-family:'Poppins',sans-serif; font-size:11px; color:#64748b; border-top:1px solid #ede9fe; background:#faf8ff; }
        .ns-footer b { color:#6d28d9; font-weight:700; }
        @media(max-width:700px){ .ns-hero{padding:28px 20px 22px} .ns-ctrl{padding:12px 16px} .ns-footer{padding:12px 20px} }
      `}</style>

      <section className="ns-wrap mb-8">
        {/* Hero */}
        <div className="ns-hero">
          <div className="ns-badge"><span className="ns-dot" />NIGAPE · GK2 Delhi · 2025</div>
          <h2 className="ns-h1">AI Career <span>Landscape</span></h2>
          <p className="ns-sub">Top AI roles, salary packages, and growth trajectories shaping India&apos;s future workforce — curated by NIGAPE Research Desk.</p>
        </div>

        {/* Stats */}
        <div className="ns-stats">
          {[["10+","AI Roles"],["₹8L+","Avg Entry CTC"],["290%","Avg YoY Growth"],["2025","Data Updated"]].map(([n,l])=>(
            <div className="ns-stat" key={l}><div className="ns-sn">{n}</div><div className="ns-sl">{l}</div></div>
          ))}
        </div>

        {/* Controls */}
        <div className="ns-ctrl">
          <div className="ns-pills">
            {cats.map(c=>(
              <button key={c} className={`ns-pill${filter===c?" on":""}`} onClick={()=>setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="ns-sorts">
            <span className="ns-slbl">Sort:</span>
            {["popularity","growth","salary"].map(k=>(
              <button key={k} className={`ns-sbtn${sortKey===k?" on":""}`} onClick={()=>setSortKey(k)}>
                {k.charAt(0).toUpperCase()+k.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="ns-tbl">
          <table>
            <thead>
              <tr>
                <th>#</th><th>Job Role</th><th>India Package</th><th>Global Package</th>
                <th>Popularity</th><th>Demand</th><th>YoY Growth</th><th>Key Skills</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((j,i)=>{
                const d=demandCfg[j.demand];
                const cc=catColor[j.cat]||["rgba(255,255,255,0.07)","rgba(255,255,255,0.2)","#fff"];
                return (
                  <tr key={j.title}>
                    <td><span className="ns-rank">{String(i+1).padStart(2,"0")}</span></td>
                    <td>
                      <div className="ns-jname">{j.title}</div>
                      <span className="ns-jcat" style={{background:cc[0],border:`1px solid ${cc[1]}`,color:cc[2]}}>{j.cat}</span>
                    </td>
                    <td><div className="ns-inr">{j.inr}</div><div className="ns-usd">per annum</div></td>
                    <td><div className="ns-inr" style={{fontSize:"12px",color:"#6d28d9"}}>{j.usd}</div><div className="ns-usd">USD / yr</div></td>
                    <td>
                      <div className="ns-pbar">
                        <div className="ns-pbg"><div className="ns-pfill" style={{width:`${j.pop}%`,background:barGradient(j.pop)}} /></div>
                        <span className="ns-pnum">{j.pop}%</span>
                      </div>
                    </td>
                    <td>
                      <span className="ns-dbadge" style={{background:d.bg,border:`1px solid ${d.border}`,color:d.color}}>
                        <span className="ns-ddot" style={{background:d.color,animation:d.pulse?"ns-blink 1.2s ease-in-out infinite":"none"}} />
                        {j.demand}
                      </span>
                    </td>
                    <td><span className="ns-grow">+{j.growth}%</span></td>
                    <td><div className="ns-stags">{j.skills.map(s=><span className="ns-stag" key={s}>{s}</span>)}</div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="ns-footer">
          Data from LinkedIn · Naukri · Glassdoor · Industry Reports &nbsp;·&nbsp; <b>NIGAPE Research Desk 2025</b>
        </div>
      </section>
    </>
  );
}