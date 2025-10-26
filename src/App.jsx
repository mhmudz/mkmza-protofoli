import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

// Helper: localStorage hook
function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
  }, [key, state]);
  return [state, setState];
}

// Animated Logo (MKMZA)
function AnimatedLogo({ hueOffset=0 }) {
  const [hue, setHue] = useState(200);
  useEffect(() => {
    let raf; let t = hue;
    const loop = () => {
      t += 0.4;
      setHue(Math.round(t) % 360);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    const onMove = (e) => {
      const w = window.innerWidth, x = e.clientX;
      const offset = Math.round((x / w) * 80 - 40);
      setHue(h => ((h + offset + hueOffset + 360) % 360));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [hueOffset]);
  return (
    <div className="flex items-center gap-3 select-none">
      <svg width="140" height="64" viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor={`hsl(${hue}, 88%, 58%)`} />
            <stop offset="100%" stopColor={`hsl(${(hue+60)%360}, 88%, 58%)`} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <text x="50%" y="55%" textAnchor="middle" fontSize="44" fontFamily="Inter, sans-serif" fontWeight="800"
          fill="url(#g1)" filter="url(#glow)" className="logo-text">MKMZA</text>
      </svg>
      <div className="hidden md:block text-sm text-gray-300">Mahmoud Khaled</div>
    </div>
  );
}

// translations (simple object)
const T = {
  en: {
    homeTitle: "Hi, I’m Mahmoud Khaled",
    homeDesc: "A Computer Science student passionate about full-stack web development. I love exploring new technologies and building creative solutions.",
    viewProjects: "View Projects",
    contactMe: "Contact Me",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    resume: "Resume",
    contact: "Contact",
    admin: "Admin",
    addSkill: "Add Skill",
    addProject: "Add Project",
    preview: "Preview",
    noProjects: "No projects yet — add some from the Admin page."
  },
  ar: {
    homeTitle: "مرحبًا، أنا محمود خالد",
    homeDesc: "طالب في كلية الحاسبات والمعلومات مهتم بتطوير الويب كاملًا. أحب تجربة تقنيات جديدة وبناء حلول عملية.",
    viewProjects: "عرض المشاريع",
    contactMe: "تواصل معي",
    about: "من أنا",
    skills: "المهارات",
    projects: "المشاريع",
    resume: "السيرة الذاتية",
    contact: "اتصل",
    admin: "إدارة",
    addSkill: "إضافة مهارة",
    addProject: "إضافة مشروع",
    preview: "المعاينة",
    noProjects: "لا توجد مشاريع الآن — أضف من صفحة الإدارة."
  }
};

const initialSkills = [
  "HTML","CSS","JavaScript","TypeScript","React","Next.js","TailwindCSS",
  "Node.js","Express","MongoDB","SQL","Git","GitHub","Python","C++",
  "REST APIs","Authentication","Docker (Basics)","Cloud Basics (AWS/Azure)"
];

function Navbar({lang, setLang}){
  const pages = ["home","about","skills","projects","resume","contact"];
  const labels = { en: ["Home","About","Skills","Projects","Resume","Contact"], ar: ["الرئيسية","من أنا","المهارات","المشاريع","السيرة","اتصل"] };
  return (
    <nav className="w-full p-4 flex justify-between items-center bg-transparent">
      <Link to="/" className="flex items-center gap-2"><AnimatedLogo /></Link>
      <div className="flex gap-4 items-center text-sm">
        {pages.map((p,i) => (
          <Link key={p} to={p === "home" ? "/" : `/${p}`} className="nav-link hover:text-white transition relative group">
            {labels[lang][i]}
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 group-hover:w-full transition-all duration-500"></span>
          </Link>
        ))}
        <button onClick={()=>setLang(lang==="en"?"ar":"en")} className="ml-2 px-3 py-1 rounded bg-gray-700 text-xs hover:bg-gray-600 transition">
          {lang.toUpperCase()}
        </button>
        <Link to="/admin" className="ml-2 px-3 py-1 rounded bg-gray-700 text-xs hover:bg-gray-600 transition">{T[lang].admin}</Link>
      </div>
    </nav>
  );
}

function Home({lang}){
  return (
    <section className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold mb-4">{T[lang].homeTitle.split("\n")[0]}</h1>
      <p className="text-gray-300 max-w-2xl">{T[lang].homeDesc}</p>
      <div className="mt-8 flex gap-4">
        <Link to="/projects" className="px-4 py-2 rounded border border-gray-600 hover:border-blue-400 hover:text-blue-300 transition">{T[lang].viewProjects}</Link>
        <a href="mailto:magilkh538899@gmail.com" className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition">{T[lang].contactMe}</a>
      </div>
    </section>
  );
}

function About({lang}){
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">{T[lang].about}</h2>
      <p className="text-gray-300">I'm a Computer Science student focused on becoming a professional web developer. Interests: front-end & back-end development, frameworks, and practical projects.</p>
    </section>
  );
}

function Skills({lang}){
  const [skills] = useLocalStorage('mkh_skills', initialSkills);
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">{T[lang].skills}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {skills.map((s,i)=>(<div key={i} className="p-3 rounded bg-gray-800 text-sm hover:shadow-[0_0_18px_rgba(147,51,234,0.22)] hover:scale-105 transition-transform duration-300">{s}</div>))}
      </div>
    </section>
  );
}

function Projects({lang}){
  const [projects] = useLocalStorage('mkh_projects', []);
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">{T[lang].projects}</h2>
      {projects.length === 0 ? (<div className="text-gray-400">{T[lang].noProjects}</div>) : (
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p,i)=>(
            <div key={i} className="p-4 rounded bg-gray-800 hover:bg-gray-700 transition">
              <h3 className="font-semibold text-lg text-blue-300">{p.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{p.description}</p>
              {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-sm block mt-2 text-purple-400 hover:underline">View Project</a>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function Resume({lang}){
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">{T[lang].resume}</h2>
      <div className="p-8 rounded bg-gray-800 text-gray-400">Resume section is empty for now — will be added later.</div>
    </section>
  );
}

function Contact({lang}){
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">{T[lang].contact}</h2>
      <div className="space-y-3 text-gray-300">
        <div>📧 <a href="mailto:magilkh538899@gmail.com">magilkh538899@gmail.com</a></div>
        <div>💼 <a href="https://www.linkedin.com/in/mahmoud-khaled-861545390" target="_blank" rel="noreferrer">LinkedIn</a></div>
        <div>🧑‍💻 <a href="https://github.com/mhmudz" target="_blank" rel="noreferrer">GitHub</a></div>
      </div>
    </section>
  );
}

function Admin({lang}){
  const [skills, setSkills] = useLocalStorage('mkh_skills', initialSkills);
  const [projects, setProjects] = useLocalStorage('mkh_projects', []);
  const [newSkill, setNewSkill] = useState('');
  const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [link, setLink] = useState('');
  const navigate = useNavigate();
  const addSkill = (e) => { e.preventDefault(); if(!newSkill.trim()) return; setSkills([newSkill.trim(), ...skills]); setNewSkill(''); };
  const addProject = (e) => { e.preventDefault(); if(!title.trim()) return; setProjects([{ title, description, link }, ...projects]); setTitle(''); setDescription(''); setLink(''); };
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">{T[lang].admin} — {T[lang].addProject}</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 rounded bg-gray-800">
          <h3 className="font-semibold mb-2">{T[lang].addSkill}</h3>
          <form onSubmit={addSkill} className="flex gap-2">
            <input value={newSkill} onChange={(e)=>setNewSkill(e.target.value)} placeholder="Skill name" className="flex-1 p-2 rounded bg-gray-700 focus:outline-none focus:ring focus:ring-purple-500" />
            <button className="px-3 py-2 rounded bg-blue-600 hover:bg-blue-500">Add</button>
          </form>
        </div>
        <div className="p-4 rounded bg-gray-800">
          <h3 className="font-semibold mb-2">{T[lang].addProject}</h3>
          <form onSubmit={addProject} className="space-y-2">
            <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Project title" className="w-full p-2 rounded bg-gray-700 focus:ring focus:ring-purple-500" />
            <input value={link} onChange={(e)=>setLink(e.target.value)} placeholder="Project link (optional)" className="w-full p-2 rounded bg-gray-700 focus:ring focus:ring-purple-500" />
            <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Short description" className="w-full p-2 rounded bg-gray-700 focus:ring focus:ring-purple-500" />
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded bg-green-600 hover:bg-green-500">Add Project</button>
              <button type="button" onClick={()=>{localStorage.clear(); navigate('/');}} className="px-3 py-2 rounded bg-red-600 hover:bg-red-500">Clear All</button>
            </div>
          </form>
        </div>
      </div>
      <div className="mt-8 p-4 rounded bg-gray-900 text-gray-300">
        <h4 className="font-semibold mb-2">{T[lang].preview}</h4>
        <div className="mb-3"><strong>Skills:</strong> {skills.join(', ')}</div>
        <div><strong>Projects:</strong> {projects.length === 0 ? ' None' : (
          <ul className="list-disc ml-5">{projects.map((p,i)=>(<li key={i}><strong>{p.title}</strong> — {p.description}</li>))}</ul>
        )}</div>
      </div>
    </section>
  );
}

export default function App(){
  const [lang, setLang] = useLocalStorage('mkh_lang', 'en');
  useEffect(()=>{ document.documentElement.dir = (lang==='ar'?'rtl':'ltr'); }, [lang]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <Navbar lang={lang} setLang={setLang} />
      <main className="pb-24">
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/about" element={<About lang={lang} />} />
          <Route path="/skills" element={<Skills lang={lang} />} />
          <Route path="/projects" element={<Projects lang={lang} />} />
          <Route path="/resume" element={<Resume lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
          <Route path="/admin" element={<Admin lang={lang} />} />
        </Routes>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 bg-black bg-opacity-40 p-3 text-sm text-gray-400 flex justify-center">
        © {new Date().getFullYear()} Mahmoud Khaled — Built with ❤️
      </footer>
    </div>
  );
}