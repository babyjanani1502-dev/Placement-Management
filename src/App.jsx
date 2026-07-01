import React from "react";
import { useState } from "react";
import { useRef } from "react";
// import { useEffect } from "react";
import {
  Menu, X, GraduationCap, Building2, Sparkles, ShieldCheck, Zap,
  Mail, Phone, MapPin, Search, ArrowRight, Send
} from "lucide-react";
import img from "./background.jpeg";

/* ---------------------------------------------------------------
   DESIGN TOKENS
   Ink (deep navy) / Paper (warm cream) / Gold + Teal accents
   Display: Fraunces · Body: Inter · Data: JetBrains Mono
--------------------------------------------------------------- */
const T = {
  ink: "#10192B",
  inkSoft: "#1B2740",
  paper: "#FAF6EC",
  paperDim: "#F1EBDB",
  line: "#E4DCC6",
  lineDark: "#2A3650",
  gold: "#D9A441",
  goldDeep: "#B9842C",
  teal: "#2F8F86",
  coral: "#E0654B",
  muted: "#6B7280",
  mutedLight: "rgba(250,246,236,0.65)",
  khaki: "khaki",
  lightsalmon: "lightsalmon",
  powderblue: "powderblue",
  greenyellow: "greenyellow",
  pink: "pink"
};

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

    .mp-root { font-family: 'Inter', sans-serif; background: ${T.paper}; color: ${T.ink}; min-height: 100vh; }
    .mp-display { font-family: 'Fraunces', serif; }
    .mp-mono { font-family: 'JetBrains Mono', monospace; }

    .mp-fade { animation: mpFadeIn 0.5s ease both; }
    @keyframes mpFadeIn { from { opacity:0; transform: translateY(8px);} to {opacity:1; transform:none;} }

    .mp-slidedown { animation: mpSlide 0.25s ease both; }
    @keyframes mpSlide { from { opacity:0; transform: translateY(-8px);} to {opacity:1; transform:none;} }

    .mp-navlink { position:relative; font-weight:500; font-size:0.92rem; letter-spacing:0.02em; color: ${T.mutedLight}; transition: color .2s ease; padding: 6px 2px; }
    .mp-navlink:hover { color: ${T.paper}; }
    .mp-navlink.active { color: ${T.gold}; }
    .mp-navlink.active::after { content:''; position:absolute; left:0; right:0; bottom:-6px; height:2px; background:${T.gold}; border-radius:2px; }

    .mp-btn-gold { background:${T.gold}; color:${T.ink}; font-weight:600; transition: transform .15s ease, background .2s ease; }
    .mp-btn-gold:hover { background:${T.goldDeep}; transform: translateY(-1px); }
    .mp-btn-gold:focus-visible, .mp-navlink:focus-visible, .mp-icon-btn:focus-visible, input:focus-visible, select:focus-visible, button:focus-visible, textarea:focus-visible {
      outline: 2px solid ${T.teal}; outline-offset: 2px;
    }
    .mp-btn-ghost { background:transparent; border:1px solid rgba(250,246,236,0.35); color:${T.paper}; font-weight:500; transition: border-color .2s ease, background .2s ease; }
    .mp-btn-ghost:hover { border-color: ${T.gold}; background: rgba(217,164,65,0.08); }

    .mp-feature-card { background:${T.paper}; border:1px solid ${T.line}; border-radius:14px; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
    .mp-feature-card:hover { transform: translateY(-4px); box-shadow: 0 18px 38px -22px rgba(16,25,43,0.35); border-color: ${T.gold}; }

    .mp-input, .mp-select { width:100%; background:${T.paper}; border:1px solid ${T.line}; border-radius:9px; padding:10px 12px; font-size:0.92rem; color:${T.ink}; transition:border-color .15s ease, box-shadow .15s ease; }
    .mp-input:focus, .mp-select:focus { border-color:${T.teal}; box-shadow: 0 0 0 3px rgba(47,143,134,0.14); outline:none; }
    .mp-label { font-size:0.78rem; font-weight:600; letter-spacing:0.02em; color:${T.muted}; text-transform:uppercase; margin-bottom:6px; display:block; }

    .mp-form-card { background:${T.paper}; border:1px solid ${T.line}; border-radius:18px; box-shadow: 0 24px 60px -32px rgba(16,25,43,0.28); }

    .mp-table-wrap { border:1px solid ${T.line}; border-radius:16px; overflow:hidden; background:${T.paper}; }
    .mp-table { width:100%; border-collapse:collapse; min-width:920px; }
    .mp-table thead th { background:${T.ink}; color:${T.mutedLight}; text-align:left; font-size:0.72rem; letter-spacing:0.06em; text-transform:uppercase; font-weight:600; padding:13px 16px; white-space:nowrap; }
    .mp-table tbody td { padding:13px 16px; font-size:0.86rem; border-top:1px solid ${T.line}; vertical-align:middle; }
    .mp-table tbody tr:hover { background:${T.paperDim}; }
    .mp-pill { display:inline-block; background:rgba(47,143,134,0.1); color:${T.teal}; border:1px solid rgba(47,143,134,0.25); border-radius:999px; padding:2px 9px; font-size:0.72rem; font-weight:600; margin:1px 3px 1px 0; }
    .mp-pill-gold { background:rgba(217,164,65,0.14); color:${T.goldDeep}; border-color:rgba(217,164,65,0.3); }

    .mp-viewmatch { background:${T.ink}; color:${T.paper}; font-weight:600; font-size:0.78rem; padding:8px 14px; border-radius:8px; transition: background .2s ease, transform .15s ease; white-space:nowrap; }
    .mp-viewmatch:hover { background:${T.teal}; transform: translateY(-1px); }

    .mp-modal-overlay { position:fixed; inset:0; background:rgba(16,25,43,0.66); backdrop-filter: blur(3px); z-index:50; display:flex; align-items:center; justify-content:center; padding:20px; animation: mpFadeIn .2s ease both; }
    .mp-modal-panel { background:${T.paper}; border-radius:20px; max-width:1100px; width:100%; max-height:88vh; overflow-y:auto; box-shadow: 0 40px 90px -30px rgba(0,0,0,0.5); }

    .mp-match-card { background:${T.paper}; border:1px solid ${T.line}; border-radius:14px; padding:18px; transition: transform .2s ease, box-shadow .2s ease; }
    .mp-match-card:hover { transform: translateY(-3px); box-shadow: 0 16px 32px -20px rgba(16,25,43,0.3); }

    .mp-required:after { content:' *'; color:${T.coral}; }

    .mp-hero-overlay { background: linear-gradient(180deg, rgba(16,25,43,0.35) 0%, rgba(16,25,43,0.55) 55%, ${T.ink} 100%); }

    @media (max-width: 640px) { .mp-table { min-width: 760px; } }
  `}</style>
);

/* ---------------------------------------------------------------
   LOGO — interlocking rings = "match" between two parties
--------------------------------------------------------------- */
const Logo = ({ light }) => (
  <div className="flex items-center gap-2.5">
    <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
      <circle cx="16" cy="20" r="11" stroke={T.gold} strokeWidth="2.2" fill="none" />
      <circle cx="25" cy="20" r="11" stroke={T.teal} strokeWidth="2.2" fill="none" />
      <path d="M19 13.5a11 11 0 0 1 0 13" stroke={T.gold} strokeWidth="0" />
    </svg>
    <span className="mp-display" style={{ fontSize: "1.28rem", fontWeight: 600, color: light ? T.paper : T.ink, letterSpacing: "-0.01em" }}>
      Placement<span style={{ color: T.gold }}>Management</span>
    </span>
  </div>
);

/* ---------------------------------------------------------------
   NAVBAR
--------------------------------------------------------------- */
const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "student", label: "Student" },
  { id: "company", label: "Companies" },
  { id: "contact", label: "Contact Us" },
];

function NavBar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const go = (id) => { setPage(id); setOpen(false); };
  return (
    <header style={{ background: T.ink, borderBottom: `1px solid ${T.lineDark}` }} className="sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between">
        <button onClick={() => go("home")} className="flex-shrink-0">
          <Logo light />
        </button>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} className={`mp-navlink ${page === n.id ? "active" : ""}`}>
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex">
          <button onClick={() => go("student")} className="mp-btn-gold rounded-lg px-4 py-2 text-sm flex items-center gap-1.5">
            Get Started <ArrowRight size={15} />
          </button>
        </div>

        <button className="md:hidden mp-icon-btn" style={{ color: T.paper }} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mp-slidedown px-5 pb-5 flex flex-col gap-1" style={{ borderTop: `1px solid ${T.lineDark}` }}>
          {NAV_ITEMS.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="text-left py-3 text-sm font-medium"
              style={{ color: page === n.id ? T.gold : T.mutedLight, borderBottom: `1px solid ${T.lineDark}` }}
            >
              {n.label}
            </button>
          ))}
          <button onClick={() => go("student")} className="mp-btn-gold rounded-lg px-4 py-2.5 text-sm mt-3">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}

/* ---------------------------------------------------------------
   HOME PAGE
--------------------------------------------------------------- */
const FEATURES = [
  { icon: GraduationCap, title: "For Students", desc: "Build a verified profile once and surface it to every recruiter searching your skill set.", color: T.gold, background: T.lightsalmon },
  { icon: Building2, title: "For Companies", desc: "Post your requirements and get a shortlist ranked by real skill overlap, not keywords.", color: T.teal, background: T.khaki },
  { icon: Sparkles, title: "Smart Matching", desc: "Our engine compares skills and CGPA thresholds to surface genuinely qualified candidates.", color: T.gold, background: T.greenyellow },
  { icon: ShieldCheck, title: "Verified Details", desc: "Department, CGPA and contact details are structured and easy for recruiters to trust.", color: T.teal, background: T.powderblue },
  { icon: Zap, title: "Fast Turnaround", desc: "No waiting on portals or PDFs — view a matched shortlist the moment you click.", color: T.gold, background: T.pink },
];

function FeatureCard({ icon: Icon, title, desc, color, background, i }) {
  return (
    <div className="mp-feature-card p-6 mp-fade" style={{ animationDelay: `${i * 70}ms`, backgroundColor: background }}>
      <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ background: "white" }}>
        <Icon size={20} color={color} />
      </div>
      <h3 className="mp-display" style={{ fontSize: "1.08rem", fontWeight: 600, marginBottom: 6 }}>{title}</h3>
      <p style={{ fontSize: "0.88rem", color: T.muted, lineHeight: 1.55 }}>{desc}</p>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div className="mp-fade">
      <section className="relative w-full" style={{ minHeight: "78vh" }}>
        <img
          src={img}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ minHeight: "78vh" }}
        />
        <div className="absolute inset-0 mp-hero-overlay" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 flex flex-col items-start" style={{ minHeight: "78vh", justifyContent: "center" }}>
          <span className="mp-mono" style={{ color: T.gold, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Student × Company Matching
          </span>
          <h1 className="mp-display" style={{ color: T.paper, fontWeight: 600, fontSize: "49px", lineHeight: 1.05, marginTop: 16, maxWidth: 780, fontFamily: "system-ui" }}>
            Where the right skills find the right seat.
          </h1>
          <p style={{ color: T.mutedLight, fontSize: "1.05rem", maxWidth: 560, marginTop: 18, lineHeight: 1.6 }}>
            Placement Management connects student profiles with company requirements through real
            skill and CGPA matching — no resumes lost in a pile.
          </p>
          <div className="flex flex-wrap gap-3 mt-9">
            <button onClick={() => setPage("student")} className="mp-btn-gold rounded-lg px-6 py-3 text-sm flex items-center gap-2">
              I'm a Student <ArrowRight size={16} />
            </button>
            <button onClick={() => setPage("company")} className="mp-btn-ghost rounded-lg px-6 py-3 text-sm flex items-center gap-2">
              I'm Hiring <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="mb-10 max-w-xl">
          <span className="mp-mono" style={{ color: T.teal, fontSize: "0.76rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Why Placement Management</span>
          <h2 className="mp-display" style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", fontWeight: 600, marginTop: 8 }}>
            Built for two audiences, one outcome.
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {FEATURES.map((f, i) => <FeatureCard key={f.title} {...f} i={i} />)}
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------
   SHARED FORM PRIMITIVES
--------------------------------------------------------------- */
const Field = ({ label, required, children }) => (
  <div>
    <label className={`mp-label ${required ? "mp-required" : ""}`}>{label}</label>
    {children}
  </div>
);

/* ---------------------------------------------------------------
   STUDENT PAGE
--------------------------------------------------------------- */
const DEPARTMENTS = ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Data Science", "Business Administration"];
const GENDERS = ["Male", "Female", "Other"];

const SEED_STUDENTS = [
  { id: 1, name: "John Mehta", email: "john.mehta@mail.com", phone: "9876543210", gender: "Male", city: "Pune", country: "India", department: "Computer Science", cgpa: "8.7", skills: ["React", "Node.js", "SQL"] },
  { id: 2, name: "Sneha Iyer", email: "sneha.iyer@mail.com", phone: "9123456780", gender: "Female", city: "Chennai", country: "India", department: "Data Science", cgpa: "9.1", skills: ["Python", "Machine Learning", "SQL"] },
  { id: 3, name: "Rohan Das", email: "rohan.das@mail.com", phone: "9988776655", gender: "Male", city: "Bengaluru", country: "India", department: "Information Technology", cgpa: "7.9", skills: ["Java", "Spring Boot", "AWS"] },
  { id: 4, name: "Priya Nair", email: "priya.nair@mail.com", phone: "9090909090", gender: "Female", city: "Kochi", country: "India", department: "Computer Science", cgpa: "8.3", skills: ["React", "Figma", "CSS"] },
  { id: 5, name: "Karthik Subramaniam", email: "karthik.s@mail.com", phone: "9871234560", gender: "Male", city: "Coimbatore", country: "India", department: "Electronics", cgpa: "7.5", skills: ["Embedded C", "IoT", "Python"] },
  { id: 6, name: "Divya Raghunathan", email: "divya.r@mail.com", phone: "9765432109", gender: "Female", city: "Hyderabad", country: "India", department: "Business Administration", cgpa: "8.0", skills: ["Excel", "Marketing", "SQL"] },
];

function StudentForm({ onAdd }) {
  const empty = { name: "", email: "", phone: "", gender: "", city: "", country: "", department: "", cgpa: "", skills: "" };
  const [form, setForm] = useState(empty);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    onAdd({
      ...form,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setForm(empty);
  };

  return (
    <form onSubmit={submit} className="mp-form-card p-6 sm:p-8">
      <h2 className="mp-display" style={{ fontSize: "1.5rem", fontWeight: 600 }}>Student Registration</h2>
      <p style={{ color: T.muted, fontSize: "0.88rem", marginTop: 4, marginBottom: 24 }}>
        Add your profile so companies can find you by skill match.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full Name" required>
          <input required className="mp-input" placeholder="e.g. Aarav Mehta" value={form.name} onChange={set("name")} />
        </Field>
        <Field label="Email" required>
          <input required type="email" className="mp-input" placeholder="you@example.com" value={form.email} onChange={set("email")} />
        </Field>
        <Field label="Phone" required>
          <input required className="mp-input" placeholder="10-digit number" value={form.phone} onChange={set("phone")} />
        </Field>
        <Field label="Gender" required>
          <select required className="mp-select" value={form.gender} onChange={set("gender")}>
            <option value="">Select gender</option>
            {GENDERS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="City" required>
          <input required className="mp-input" placeholder="e.g. Chennai" value={form.city} onChange={set("city")} />
        </Field>
        <Field label="Country" required>
          <input required className="mp-input" placeholder="e.g. India" value={form.country} onChange={set("country")} />
        </Field>
        <Field label="Department" required>
          <select required className="mp-select" value={form.department} onChange={set("department")}>
            <option value="">Select department</option>
            {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </Field>
        <Field label="CGPA" required>
          <input required type="number" min="0" max="10" step="0.01" className="mp-input" placeholder="e.g. 8.5" value={form.cgpa} onChange={set("cgpa")} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Skills (comma separated)" required>
            <input required className="mp-input" placeholder="e.g. React, Node.js, SQL" value={form.skills} onChange={set("skills")} />
          </Field>
        </div>
      </div>
      <button type="submit" className="mp-btn-gold rounded-lg px-6 py-3 text-sm mt-7 flex items-center gap-2">
        Register Student <Send size={15} />
      </button>
    </form>
  );
}

function StudentGrid({ students, setStudents }) {

  // Spring Boot Backend
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch("http://localhost:8080/fetchAllStudents");
  //       const data = await response.json();
  //       setStudents(data);
  //     } catch (error) {
  //       console.error("Error fetching students:", error);
  //     }
  //   };

  //   fetchData();
  // }, [setStudents]);


  return (
    <div className="mp-table-wrap mt-10 overflow-x-auto">
      <table className="mp-table">
        <thead>
          <tr>
            {["ID", "Name", "Email", "Phone", "Gender", "City", "Country", "Department", "CGPA", "Skills"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="mp-mono" style={{ color: T.muted }}>{String(s.id).padStart(3, "0")}</td>
              <td style={{ fontWeight: 600 }}>{s.name}</td>
              <td style={{ color: T.muted }}>{s.email}</td>
              <td style={{ color: T.muted }}>{s.phone}</td>
              <td>{s.gender}</td>
              <td>{s.city}</td>
              <td>{s.country}</td>
              <td>{s.department}</td>
              <td className="mp-mono" style={{ fontWeight: 600, color: T.teal }}>{s.cgpa}</td>
              <td> {(s.skills || []).map((sk) => (
                <span key={sk} className="mp-pill">{sk}</span>
              ))}
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr><td colSpan={10} style={{ textAlign: "center", color: T.muted, padding: "28px" }}>No students registered yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function StudentPage({ students, setStudents }) {

  // Spring Boot Backend
  // const onAdd = async (data) => {
  //   console.log("Sending:", data);

  //   try {
  //     const response = await fetch("http://localhost:8080/addStudent", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(data),
  //     });
  //     console.log("Status:", response.status);   // 👈 Indha line add pannu

  //     const newStudent = await response.json();
  //     console.log(newStudent);

  //     setStudents((prev) => [...prev, newStudent]);

  //     console.log("Status:", response.status);

  //     const text = await response.text();
  //     console.log("Response:", text);

  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // Spring Boot Backend
  const counter = useRef(students.length + 1);

  const onAdd = (data) => {
    setStudents((prev) => [...prev, { id: counter.current++, ...data }]);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 mp-fade">
      <StudentForm onAdd={onAdd} />
      <div className="mt-12 flex items-center justify-between flex-wrap gap-2">
        <h3 className="mp-display" style={{ fontSize: "1.3rem", fontWeight: 600 }}>Registered Students</h3>
        <span className="mp-mono" style={{ fontSize: "0.78rem", color: T.muted }}>{students.length} total</span>
      </div>
      <StudentGrid students={students} setStudents={setStudents} />
    </div>
  );
}

/* ---------------------------------------------------------------
   COMPANY PAGE
--------------------------------------------------------------- */
const SEED_COMPANIES = [
  { id: 1, company: "TCS", skills: ["React", "Node.js", "AWS"], city: "Bengaluru", country: "India", cgpa: "7.5" },
  { id: 2, company: "Cognizant", skills: ["Python", "Machine Learning", "SQL"], city: "Hyderabad", country: "India", cgpa: "8.0" },
  { id: 3, company: "Wipro Systems", skills: ["Embedded C", "IoT"], city: "Chennai", country: "India", cgpa: "7.0" },
  { id: 4, company: "Infosys", skills: ["Figma", "CSS", "React"], city: "Pune", country: "India", cgpa: "7.8" },
];

function CompanyForm({ onAdd }) {
  const empty = { company: "", skills: "", city: "", country: "", cgpa: "" };
  const [form, setForm] = useState(empty);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.company) return;
    onAdd({ ...form, skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean) });
    setForm(empty);
  };

  return (
    <form onSubmit={submit} className="mp-form-card p-6 sm:p-8">
      <h2 className="mp-display" style={{ fontSize: "1.5rem", fontWeight: 600 }}>Company Registration</h2>
      <p style={{ color: T.muted, fontSize: "0.88rem", marginTop: 4, marginBottom: 24 }}>
        Tell us what you're hiring for and we'll surface a matched shortlist.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Company Name" required>
          <input required className="mp-input" placeholder="e.g. Nimbus Tech" value={form.company} onChange={set("company")} />
        </Field>
        <Field label="Minimum CGPA" required>
          <input required type="number" min="0" max="10" step="0.01" className="mp-input" placeholder="e.g. 7.5" value={form.cgpa} onChange={set("cgpa")} />
        </Field>
        <Field label="City" required>
          <input required className="mp-input" placeholder="e.g. Bengaluru" value={form.city} onChange={set("city")} />
        </Field>
        <Field label="Country" required>
          <input required className="mp-input" placeholder="e.g. India" value={form.country} onChange={set("country")} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Required Skills (comma separated)" required>
            <input required className="mp-input" placeholder="e.g. React, Node.js, AWS" value={form.skills} onChange={set("skills")} />
          </Field>
        </div>
      </div>
      <button type="submit" className="mp-btn-gold rounded-lg px-6 py-3 text-sm mt-7 flex items-center gap-2">
        Register Company <Send size={15} />
      </button>
    </form>
  );
}

function CompanyGrid({ companies, onViewMatch }) {
  return (
    <div className="mp-table-wrap mt-10 overflow-x-auto">
      <table className="mp-table">
        <thead>
          <tr>
            {["ID", "Company", "Skills", "City", "Country", "Min CGPA", ""].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {companies.map((c) => (
            <tr key={c.id}>
              <td className="mp-mono" style={{ color: T.muted }}>{String(c.id).padStart(3, "0")}</td>
              <td style={{ fontWeight: 600 }}>{c.company}</td>
              <td>{c.skills.map((sk) => <span key={sk} className="mp-pill mp-pill-gold">{sk}</span>)}</td>
              <td>{c.city}</td>
              <td>{c.country}</td>
              <td className="mp-mono" style={{ fontWeight: 600, color: T.teal }}>{c.cgpa}</td>
              <td><button onClick={() => onViewMatch(c)} className="mp-viewmatch">View Match</button></td>
            </tr>
          ))}
          {companies.length === 0 && (
            <tr><td colSpan={7} style={{ textAlign: "center", color: T.muted, padding: "28px" }}>No companies registered yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function CompanyPage({ companies, setCompanies, onViewMatch }) {

  // Spring Boot Backend
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch("http://localhost:8080/fetchAllCompanies");

  //       const data = await response.json();

  //       setCompanies(data);
  //     } catch (error) {
  //       console.error("Error fetching companies:", error);
  //     }
  //   };

  //   fetchData();
  // }, [setCompanies]);

  // const onAdd = async (data) => {
  //   try {
  //     const response = await fetch("http://localhost:8080/addCompany", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(data),
  //     });

  //     const newCompany = await response.json();

  //     setCompanies((prev) => [...prev, newCompany]);

  //   } catch (error) {
  //     console.error("Error:", error);
  //   }
  // };

  // Spring Boot Backend
  const counter = useRef(companies.length + 1);

  const onAdd = (data) => {
    setCompanies((prev) => [...prev, { id: counter.current++, ...data }]);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 mp-fade">
      <CompanyForm onAdd={onAdd} />
      <div className="mt-12 flex items-center justify-between flex-wrap gap-2">
        <h3 className="mp-display" style={{ fontSize: "1.3rem", fontWeight: 600 }}>Registered Companies</h3>
        <span className="mp-mono" style={{ fontSize: "0.78rem", color: T.muted }}>{companies.length} total</span>
      </div>
      <CompanyGrid companies={companies} onViewMatch={onViewMatch} />
    </div>
  );
}

/* ---------------------------------------------------------------
   MATCH MODAL
--------------------------------------------------------------- */
function matchedStudents(company, students) {
  const reqSkills = company.skills.map((s) => s.toLowerCase());
  return students
    .map((s) => {
      // const stSkills = s.skills.map((x) => x.toLowerCase());
      const overlap = s.skills.filter((sk) => reqSkills.includes(sk.toLowerCase()));
      const meetsCgpa = parseFloat(s.cgpa || 0) >= parseFloat(company.cgpa || 0);
      return { student: s, overlap, score: overlap.length, meetsCgpa };
    })
    .filter((m) => m.score > 0 && m.meetsCgpa)
    .sort((a, b) => b.score - a.score);
}

function MatchModal({ company, students, onClose }) {
  if (!company) return null;
  const matches = matchedStudents(company, students);

  return (
    <div className="mp-modal-overlay" onClick={onClose}>
      <div className="mp-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 p-6 sm:p-8 pb-5" style={{ borderBottom: `1px solid ${T.line}` }}>
          <div>
            <span className="mp-mono" style={{ color: T.teal, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Matched Students
            </span>
            <h2 className="mp-display" style={{ fontSize: "1.6rem", fontWeight: 600, marginTop: 4 }}>{company.company}</h2>
            <div className="flex flex-wrap gap-1 mt-3">
              {company.skills.map((sk) => <span key={sk} className="mp-pill mp-pill-gold">{sk}</span>)}
              <span className="mp-pill">Min CGPA {company.cgpa}</span>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="mp-icon-btn flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: T.paperDim, color: T.ink }}>
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {matches.length === 0 ? (
            <div className="text-center py-14">
              <Search size={28} color={T.muted} className="mx-auto mb-3" />
              <p style={{ color: T.muted, fontSize: "0.92rem" }}>No students currently match these skills and CGPA threshold.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {matches.map(({ student, overlap }) => (
                <div key={student.id} className="mp-match-card">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="mp-display" style={{ fontWeight: 600, fontSize: "1.05rem" }}>{student.name}</h4>
                    <span className="mp-mono" style={{ color: T.teal, fontWeight: 600, fontSize: "0.85rem" }}>{student.cgpa}</span>
                  </div>
                  <p style={{ color: T.muted, fontSize: "0.82rem", marginBottom: 10 }}>{student.department}</p>
                  <div className="flex items-center gap-1.5 mb-1.5" style={{ fontSize: "0.8rem", color: T.muted }}>
                    <MapPin size={13} /> {student.city}, {student.country}
                  </div>
                  <div className="flex items-center gap-1.5 mb-3" style={{ fontSize: "0.8rem", color: T.muted }}>
                    <Mail size={13} /> {student.email}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {student.skills.map((sk) => (
                      <span key={sk} className={`mp-pill ${overlap.includes(sk) ? "mp-pill-gold" : ""}`}>{sk}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   CONTACT PAGE
--------------------------------------------------------------- */
function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 mp-fade">
      <span className="mp-mono" style={{ color: T.teal, fontSize: "0.76rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Get in touch</span>
      <h2 className="mp-display" style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 600, marginTop: 8, marginBottom: 36 }}>
        Questions about Placement Management? Reach out.
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="mp-feature-card p-6 flex flex-col items-start" style={{ backgroundColor: "palegreen" }} >
          <Mail size={20} color={T.gold} className="mb-3" />
          <p style={{ fontWeight: 600, fontSize: "0.92rem" }}>Email</p>
          <p style={{ color: T.muted, fontSize: "0.85rem" }}>hello@placement.com</p>
        </div>
        <div className="mp-feature-card p-6 flex flex-col items-start" style={{ backgroundColor: "pink" }}>
          <Phone size={20} color={T.teal} className="mb-3" />
          <p style={{ fontWeight: 600, fontSize: "0.92rem" }}>Phone</p>
          <p style={{ color: T.muted, fontSize: "0.85rem" }}>+91 98765 43210</p>
        </div>
        <div className="mp-feature-card p-6 flex flex-col items-start" style={{ backgroundColor: "powderblue" }}>
          <MapPin size={20} color={T.gold} className="mb-3" />
          <p style={{ fontWeight: 600, fontSize: "0.92rem" }}>Office</p>
          <p style={{ color: T.muted, fontSize: "0.85rem" }}>Chennai, Tamil Nadu, India</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   APP ROOT
--------------------------------------------------------------- */
export default function App() {
  const [page, setPage] = useState("home");
  const [students, setStudents] = useState(SEED_STUDENTS);
  const [companies, setCompanies] = useState(SEED_COMPANIES);
  const [matchCompany, setMatchCompany] = useState(null);


  return (
    <div className="mp-root">
      <GlobalStyle />
      <NavBar page={page} setPage={setPage} />
      <main key={page}>
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "student" && <StudentPage students={students} setStudents={setStudents} />}
        {page === "company" && (
          <CompanyPage companies={companies} setCompanies={setCompanies} onViewMatch={setMatchCompany} />
        )}
        {page === "contact" && <ContactPage />}
      </main>

      <footer style={{ background: T.ink, borderTop: `1px solid ${T.lineDark}` }} className="mt-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Logo light />
          <p style={{ color: T.mutedLight, fontSize: "0.8rem" }}>© 2026 Placement Management. Built for students and recruiters.</p>
        </div>
      </footer>

      {matchCompany && (
        <MatchModal company={matchCompany} students={students} onClose={() => setMatchCompany(null)} />
      )}
    </div>
  );
}