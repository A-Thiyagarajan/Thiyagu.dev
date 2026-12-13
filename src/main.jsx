import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award,
  BrainCircuit, BriefcaseBusiness, Cable, ChartNoAxesCombined, Check, Code2, Database, Download, ExternalLink, FileText,
  Eye, Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, Maximize, Menu, Minus, PanelsTopLeft, Phone, Plus, Printer, Send, Share2, ShieldCheck, SlidersHorizontal, Sparkles, Trash2, UserRound, Wrench, X,
} from 'lucide-react';
import {
  siCss, siFastapi, siFirebase, siGit, siGithub, siGithubpages, siHtml5,
  siHuggingface, siJavascript, siJupyter, siKeras, siLinux, siMongodb,
  siMysql, siNumpy, siOpencv, siPandas, siPostman, siPostgresql, siPython,
  siPytorch, siScikitlearn, siTensorflow,
} from 'simple-icons';
import { certificates, experiences, profile, projects, resume, skills } from './data';
import { leetcodeSolvedProblems } from './leetcode-data';
import { guviCodeKataSolvedProblems } from './codekata-data';
import './style.css';
import './reference-theme.css';

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['DSA Tracker', 'tracker'],
  ['Experience', 'experience'], ['Education', 'education'], ['Recognition', 'achievements'], ['Certificates', 'certificates'], ['Contact', 'contact'],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showMoreMobile, setShowMoreMobile] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.2, 0.5] });
    navigation.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return <header className="site-header"><div className="header-inner">
    <a className="brand" href="#home" aria-label="Portfolio, home"><img className="brand-mark" src={assetUrl('/thiyagarajan.png')} alt=""/><span>Portfolio</span></a>
    <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
    <nav id="main-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}${showMoreMobile ? ' show-more-mobile' : ''}`} aria-label="Main navigation">
      {navigation.map(([label, id]) => <a key={id} href={`#${id}`} className={`${active === id ? 'active ' : ''}${['projects', 'experience', 'education'].includes(id) ? 'mobile-primary-link' : 'mobile-extra-link'}`} onClick={() => { setMenuOpen(false); setShowMoreMobile(false); }}>{label}</a>)}
      <button className="mobile-nav-toggle" type="button" aria-label={showMoreMobile ? 'Show fewer navigation links' : 'View more navigation links'} aria-controls="main-navigation" aria-expanded={showMoreMobile} onClick={() => setShowMoreMobile((visible) => !visible)}><span className="mobile-nav-toggle-text">{showMoreMobile ? 'Show less' : 'View more'}</span>{showMoreMobile ? <X className="mobile-nav-toggle-icon" size={18}/> : <Menu className="mobile-nav-toggle-icon" size={18}/>}</button>
      <div className="tablet-nav-dropdown">{navigation.filter(([, id]) => !['projects', 'experience', 'education'].includes(id)).map(([label, id]) => <a key={`tablet-${id}`} href={`#${id}`} onClick={() => { setShowMoreMobile(false); setMenuOpen(false); }}>{label}</a>)}<ResumeLink className="nav-resume" label="Resume"/></div>
      <ResumeLink className="nav-resume" label="Resume"/>
    </nav>
  </div></header>;
}

function ResumeLink({ className = '', label = 'Download resume' }) {
  const [availability, setAvailability] = useState('checking');
  useEffect(() => {
    let mounted = true;
    fetch(assetUrl(resume), { method: 'HEAD' }).then((response) => {
      const type = response.headers.get('content-type') || '';
      if (mounted) setAvailability(response.ok && type.includes('pdf') ? 'ready' : 'missing');
    }).catch(() => mounted && setAvailability('missing'));
    return () => { mounted = false; };
  }, []);
  if (availability === 'checking') return <span className={`resume-status ${className}`}>Checking resume…</span>;
  if (availability === 'missing') return <span className={`resume-status ${className}`} title="Add resume.pdf to the public folder to enable the download">Resume unavailable</span>;
  return <a className={`button button-primary ${className}`} href={assetUrl(resume)} download="Thiyagarajan_resume.pdf">{label}<Download size={15}/></a>;
}

function SectionHeading({ eyebrow, title, description, id }) {
  return <div className="section-heading" id={id}><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}

function Hero() {
  return <section className="hero-section page-width" id="home"><div className="hero-copy">
    <p className="eyebrow">Artificial Intelligence · Software Development</p>
    <h1>Hello, I&apos;m <br/><span>Thiyagarajan</span></h1>
    <p className="hero-title">AI &amp; Machine Learning Engineer <span>|</span> Full-Stack Developer</p>
    <p className="hero-description">An aspiring AI/ML Engineer passionate about building intelligent applications, developing scalable software solutions, and transforming real-world problems into impactful technology.</p>
    <div className="hero-actions"><a className="button button-primary" href="#projects">View my projects <ArrowDownRight size={16}/></a><ResumeLink label="Download resume"/></div>
    <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div>
  </div><div className="hero-visual"><img className="hero-illustration" src={assetUrl('/exec-07cd9854-8dac-4cdb-bc6e-573e18ffa4e5.png')} alt="AI neural network and machine learning illustration with speech emotion AI, MFCC audio features, CNN and RNN models, full-stack development, and real-time insights"/></div>
    <a className="scroll-cue" href="#about"><span/> Scroll to explore <ArrowDown size={13}/></a>
  </section>;
}

function SkillStrip() {
  const items = projects.map((project) => project.title);
  return <div className="skill-strip" aria-label="Featured projects"><div className="skill-strip-track">{[...items, ...items].map((item, index) => <span key={`${item}-${index}`}>{item}<i aria-hidden="true">✳</i></span>)}</div></div>;
}

function About() {
  return <section className="about-band" id="about"><div className="page-width section-block"><div className="about-layout"><div className="about-visual" aria-label="Portrait of Thiyagarajan"><div className="about-circle"><img src={assetUrl('/thiyagarajan.png')} alt="Portrait of Thiyagarajan" loading="lazy"/></div></div><div className="about-content"><SectionHeading eyebrow="About me" title="Who is Thiyagarajan?"/><div className="about-copy">
    <p>I am a B.Tech Artificial Intelligence and Machine Learning student at Saveetha Engineering College with a strong interest in Artificial Intelligence, Deep Learning, Computer Vision, and Full-Stack Development.</p>
    <p>I enjoy developing practical applications that combine intelligent models with user-friendly interfaces. I have worked on projects involving medical image classification, document processing, and full-stack web applications.</p>
    <p>My goal is to keep improving my technical skills and contribute to useful software and AI solutions.</p>
  </div><div className="about-highlights"><span><strong>8.15</strong> CGPA</span><span><strong>2022–2026</strong> B.Tech AI &amp; ML</span><span><strong>Classification</strong> First Class</span></div></div></div></div></section>;
}

function Skills() {
  const [openSkill, setOpenSkill] = useState(null);
  const icons = [<Code2/>, <BrainCircuit/>, <Layers3/>, <PanelsTopLeft/>, <Database/>, <Wrench/>];
  const brandMarks = {
    Python: siPython, JavaScript: siJavascript, HTML: siHtml5, CSS: siCss,
    OpenCV: siOpencv, TensorFlow: siTensorflow, PyTorch: siPytorch, Keras: siKeras,
    'Scikit-Learn': siScikitlearn, FastAPI: siFastapi, NumPy: siNumpy, Pandas: siPandas,
    PostgreSQL: siPostgresql, MySQL: siMysql, Firebase: siFirebase, MongoDB: siMongodb,
    'GitHub Pages': siGithubpages, 'Hugging Face Spaces': siHuggingface,
    Git: siGit, GitHub: siGithub, Postman: siPostman, 'Jupyter Notebook': siJupyter, Linux: siLinux,
  };
  const genericMarks = {
    Java: Code2, SQL: Database, 'Deep Learning': BrainCircuit, 'Machine Learning': BrainCircuit,
    'Computer Vision': Activity, NLP: FileText, 'Predictive Analytics': ChartNoAxesCombined,
    'Generative AI': Sparkles, 'Neural Networks': BrainCircuit, 'Model Training': SlidersHorizontal,
    'REST APIs': Cable, 'Frontend and Backend Development': PanelsTopLeft,
    'Responsive Web Design': PanelsTopLeft, 'Authentication Systems': ShieldCheck,
    'API Integration': Cable, Matplotlib: ChartNoAxesCombined, 'VS Code': Code2,
  };
  function SkillMark({ name }) {
    const brand = brandMarks[name];
    if (brand) return <svg className="skill-tag-mark" viewBox="0 0 24 24" aria-hidden="true" style={{ color: `#${brand.hex}` }}><path fill="currentColor" d={brand.path}/></svg>;
    const Mark = genericMarks[name] || Code2;
    return <Mark className="skill-tag-mark generic" aria-hidden="true"/>;
  }
  return <section className="section-block section-tint" id="skills"><div className="page-width"><SectionHeading eyebrow="Technical skills" title="Tools I use to solve problems." description="A focused selection of technologies from my project and coursework experience."/><div className="skills-grid">{skills.map((group, index) => <article className={`skill-card${openSkill === index ? ' mobile-open' : ''}`} key={group.title}><div className="skill-card-heading"><span className="skill-icon">{icons[index]}</span><h3>{group.title}</h3><button className="mobile-card-toggle" type="button" aria-expanded={openSkill === index} onClick={() => setOpenSkill(openSkill === index ? null : index)}>{openSkill === index ? 'Hide' : 'View'}</button></div><div className="skill-tags">{group.items.map((item) => <span className="skill-tag" key={item}><SkillMark name={item}/><span>{item}</span></span>)}</div></article>)}</div></div></section>;
}

function ProjectCard({ project }) {
  return <article className="project-card"><div className="project-image"><img src={assetUrl(project.image)} alt={`${project.title} interface`} loading="lazy"/></div><div className="project-body"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>{project.details.length > 0 && <ul className="project-details">{project.details.map((detail) => <li key={detail}><Check size={14}/>{detail}</li>)}</ul>}{project.technologies.length > 0 && <div className="technology-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}<div className="project-actions">{project.demo && <a className="project-demo-link" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a>}{project.source && <a className="project-source-link" href={project.source} target="_blank" rel="noreferrer"><Github size={14}/> Source code</a>}</div></div></article>;
}

function Projects() {
  return <section className="section-block page-width" id="projects"><SectionHeading eyebrow="Selected work" title="Projects" description="A selection of AI, machine learning, and full-stack applications."/><div className="projects-grid">{projects.map((project) => <ProjectCard key={project.title} project={project}/>)}</div></section>;
}

function Experience() {
  const [selectedCredential, setSelectedCredential] = useState(null);
  const credentialScroll = React.useRef(0);
  const credentialHistory = React.useRef(false);
  const credentialScrollMode = React.useRef('auto');
  const openCredential = (item) => {
    credentialScroll.current = window.scrollY;
    if (window.matchMedia('(max-width: 760px)').matches) {
      credentialHistory.current = true;
      credentialScrollMode.current = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      window.history.pushState({ ...(window.history.state || {}), mobileExperienceCredential: true }, '', `${window.location.pathname}${window.location.search}#experience-certificate`);
    }
    setSelectedCredential(item);
  };
  const closeCredential = () => {
    if (credentialHistory.current && window.history.state?.mobileExperienceCredential) window.history.back();
    else setSelectedCredential(null);
  };
  useEffect(() => {
    if (!selectedCredential || !window.matchMedia('(max-width: 760px)').matches) return undefined;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = 'fixed'; body.style.top = `-${credentialScroll.current}px`; body.style.width = '100%'; body.style.overflow = 'hidden';
    const handlePopState = () => { credentialHistory.current = false; setSelectedCredential(null); };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      Object.assign(body.style, previous);
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.history.scrollRestoration = credentialScrollMode.current;
      window.scrollTo({ top: credentialScroll.current, left: 0, behavior: 'instant' });
      requestAnimationFrame(() => { root.style.scrollBehavior = previousBehavior; });
    };
  }, [selectedCredential]);
  return <section className="section-block section-tint" id="experience"><div className="page-width"><SectionHeading eyebrow="Experience" title="Internships and practical experience." description="Applied machine learning and software development skills in hands-on internship projects."/><div className="experience-list">{experiences.map((item, index) => <article className="experience-card" key={item.company}><header className="experience-card-heading"><span className={`experience-company-mark ${index === 0 ? 'retech-mark' : 'arjun-mark'}`}><img src={assetUrl(item.logo)} alt="" loading="lazy"/></span><div className="experience-main"><h3>{item.title}</h3><p className="experience-company">{item.company} · {item.type}</p></div><div className="experience-meta"><span>{item.period}</span><span>{item.location}</span></div></header><div className="experience-card-content"><div className="experience-details"><ul className="experience-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="experience-skills">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><a className={`experience-certificate ${index === 0 ? 'retech-certificate' : 'mobile-certificate'}`} href={assetUrl(item.certificateImage)} target="_blank" rel="noreferrer" aria-label={`Open ${item.company} internship certificate`}><img src={assetUrl(item.certificateImage)} alt={`${item.company} internship certificate`} loading="lazy"/><span>View certificate <ArrowUpRight size={13}/></span></a></div></article>)}</div><div className="experience-credential-list">{experiences.map((item, index) => <article className="experience-credential-card" key={`credential-${item.company}`}><header className="experience-mobile-heading"><span className={`experience-company-mark ${index === 0 ? 'retech-mark' : 'arjun-mark'}`}><img src={assetUrl(item.logo)} alt="" loading="lazy"/></span><div><h3>{item.title}</h3><p>{item.company} · {item.type}</p></div></header><div className="experience-mobile-meta"><span>{item.period}</span><span><MapPin size={13}/>{item.location}</span></div><ul className="experience-mobile-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="experience-mobile-certificate"><a className="experience-credential-image" href={assetUrl(item.certificateImage)} target="_blank" rel="noreferrer" aria-label={`Open ${item.company} certificate`}><img src={assetUrl(item.certificateImage)} alt={`${item.company} certificate`} loading="lazy"/><span><Maximize size={16}/></span></a><div className="experience-credential-copy"><div className="experience-credential-badges"><span><Check size={13}/> Certificate</span><span><BriefcaseBusiness size={13}/> Credential</span></div><h4>{index === 0 ? 'Certificate of Internship' : 'Certificate of Completion'}</h4><p className="experience-credential-company"><img src={assetUrl(item.logo)} alt="" loading="lazy"/>{item.company} · {item.type}</p><p className="experience-credential-period"><Award size={14}/>{item.period}</p><button className="experience-credential-view" type="button" onClick={() => openCredential(item)}>View Certificate <ArrowUpRight size={14}/></button></div></div><div className="experience-mobile-skills">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>{selectedCredential && <div className="experience-credential-page" role="dialog" aria-modal="true" aria-label="Experience certificate details"><header className="experience-credential-page-header"><button type="button" onClick={closeCredential}><ArrowLeft size={15}/> Back to Experience</button></header><div className="experience-credential-page-content"><div className="experience-full-certificate"><img src={assetUrl(selectedCredential.certificateImage)} alt={`${selectedCredential.company} certificate`}/><a href={assetUrl(selectedCredential.certificateImage)} target="_blank" rel="noreferrer" aria-label="Open certificate image"><Maximize size={16}/></a></div><article className="experience-credential-detail"><div className="experience-credential-badges"><span><Check size={13}/> Experience Credential</span></div><h2>Certificate of Completion</h2><p className="experience-credential-subtitle">{selectedCredential.title} · {selectedCredential.type}</p><ul><li><BriefcaseBusiness size={15}/>{selectedCredential.company}</li><li><FileText size={15}/>{selectedCredential.period}</li><li><Check size={15}/>{selectedCredential === experiences[0] ? 'Speech Emotion Recognition for Call Centers' : 'Android Application Development'}</li><li><MapPin size={15}/>{selectedCredential.location}</li></ul><div className={`experience-credential-page-actions${selectedCredential.verifyUrl ? ' has-verification' : ''}`}><a className="credential-download-action" href={assetUrl(selectedCredential.certificateImage)} download><Download size={15}/> Download certificate</a>{selectedCredential.verifyUrl && <a className="credential-verify-action" href={selectedCredential.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={15}/> Verify credentials <ArrowUpRight size={14}/></a>}</div></article></div></div>}</div></section>;
}

function Education() {
  const [preview, setPreview] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showSemesterMarksheets, setShowSemesterMarksheets] = useState(false);
  const [fullViewSemester, setFullViewSemester] = useState(null);
  const [verificationSemester, setVerificationSemester] = useState(null);
  const [studentInfoOpen, setStudentInfoOpen] = useState(false);
  const [mobileActionsOpen, setMobileActionsOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [showIdCardFull, setShowIdCardFull] = useState(false);
  const shareCopiedTimer = React.useRef(null);
  const previewScroll = React.useRef(0);
  const previewHistory = React.useRef(false);
  const previewScrollMode = React.useRef('auto');
  const records = [
    { date: '2022 \u2013 2026', degree: 'B.Tech, Artificial Intelligence and Machine Learning', subtitle: 'Undergraduate Degree Certificate \u00b7 B.Tech AI & ML', school: 'Saveetha Engineering College', result: 'CGPA: 8.15', certificate: 'B.Tech, Artificial Intelligence and Machine Learning.png', details: [['Institution', 'Saveetha Engineering College'], ['Program', 'B.Tech \u00b7 Artificial Intelligence and Machine Learning'], ['Student Name', 'Thiyagarajan A.'], ['Registration No.', '212222240110'], ['Serial No.', '19386'], ['Issue Date', 'June 2026'], ['Study Period', 'Nov 2022 \u2013 May 2026'], ['Performance', 'CGPA: 8.15']], semesters: [['Semester 1', 'JAN-2023', '15-JUN-2023', '22 JUN 2023', '27', '27', '7.96', '7.96'], ['Semester 2', 'JUN-2023', '15-NOV-2023', '22 NOV 2023', '27', '54', '8.19', '8.07'], ['Semester 3', 'NOV-2023', '08-APR-2024', '15 APR 2024', '30', '84', '8.23', '8.13'], ['Semester 4', 'MAY-2024', '29-JUL-2024', '05 AUG 2024', '27', '111', '7.70', '8.03'], ['Semester 5', 'DEC-2024', '13-MAR-2025', '03 APR 2025', '28', '139', '8.19', '8.06'], ['Semester 6', 'JUN-2025', '30-SEP-2025', '13 OCT 2025', '13', '152', '8.08', '8.06'], ['Semester 7', 'DEC-2025', '23-FEB-2026', '17 MAR 2026', '9', '161', '8.44', '8.08'], ['Semester 8', 'MAR-2026', '16-JUN-2026', '10 JUL 2026', '7', '168', '10.00', '8.15']], semesterSummary: ['168', '8.15'] },
    { date: '2021 \u2013 2022', degree: 'Higher Secondary Certificate', subtitle: 'Second Year Mark Certificate \u00b7 HSC', school: 'TMHNU Matric Hr. Sec. School', result: '89.66%', certificate: 'Higher Secondary Certificate.jpg', verifyUrl: 'https://certverify.tndge.org/ceti-verify/c19be9f363571270e3a0b103c8187ebb/5150754/26bf08ec189e1e46c27cc843b16ae871', details: [['Institution', 'TMHNU Matric Hr. Sec. School'], ['Board', 'State Board of School Examinations, Tamil Nadu'], ['Student Name', 'Thiyagarajan A.'], ['Roll No.', '5150754'], ['Certificate No.', '32146865'], ['Permanent Register No.', '2111150605'], ['Issue Date', 'May 2022'], ['Total Mark', '538/600'], ['Performance', '89.66%']], marks: [['TAMIL', '093 / 100', '083 Theory + 010 Internal'], ['ENGLISH', '089 / 100', '079 Theory + 010 Internal'], ['PHYSICS', '087 / 100', '057 Theory + 020 Practical + 010 Internal'], ['CHEMISTRY', '090 / 100', '060 Theory + 020 Practical + 010 Internal'], ['BIOLOGY', '095 / 100', '065 Theory + 020 Practical + 010 Internal'], ['MATHEMATICS', '084 / 100', '074 Theory + 010 Internal']], summary: ['538 / 600', 'PASS (FIRST CLASS WITH DISTINCTION)', 'Medium of Instruction: ENGLISH', 'Highest: 95/100 (Biology). Average: 89.66%'] },
    { date: '2019 \u2013 2020', degree: 'Secondary School Certificate', subtitle: 'Secondary School Leaving Certificate \u00b7 SSLC', school: 'TMHNU Matric Hr. Sec. School', result: '93.4%', certificate: 'Secondary School Certificate.jpg', verifyUrl: 'https://certverify.tndge.org/ceti-verify/8adf74d7c69955603fe1cec1e7d3f41e/4166612/8ad6746c903a765c38767caf9d80ec49', details: [['Institution', 'TMHNU Matric Hr. Sec. School'], ['Board', 'State Board of School Examinations, Tamil Nadu'], ['Student Name', 'Thiyagarajan A.'], ['Roll No.', '4166612'], ['Certificate No.', '11193840'], ['Permanent Register No.', 'XM20R0254166612'], ['Issue Date', 'March 2020'], ['Total Mark', '467/500'], ['Performance', '93.4%']], marks: [['TAMIL', '088 / 100', 'ZERO EIGHT EIGHT'], ['ENGLISH', '091 / 100', 'ZERO NINE ONE'], ['MATHEMATICS', '092 / 100', 'ZERO NINE TWO'], ['SCIENCE', '097 / 100', 'Theory: 072 ? Practical: 025'], ['SOCIAL SCIENCE', '099 / 100', 'ZERO NINE NINE']], summary: ['467 / 500', 'PASS (FIRST CLASS WITH DISTINCTION)', 'Medium of Instruction: ENGLISH', 'Highest: 99/100 (Social Science). Average: 93.4%'] },
  ];
  const certificateUrl = (file) => assetUrl(`/certificates/${file.replaceAll(' ', '%20')}`);
  const closeSemesterMarksheets = () => {
    if (window.matchMedia('(max-width: 760px)').matches && window.history.state?.mobileSemesterMarksheets) {
      window.history.back();
      return;
    }
    setShowSemesterMarksheets(false);
    if (window.location.hash === '#semester-marksheets') {
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#education-certificate-preview`);
    }
  };
  const openSemesterMarksheets = () => {
    if (window.matchMedia('(max-width: 760px)').matches) {
      window.history.pushState({ ...(window.history.state || {}), mobileSemesterMarksheets: true }, '', `${window.location.pathname}${window.location.search}#semester-marksheets`);
    }
    setShowSemesterMarksheets(true);
  };
  const toggleStudentInfo = () => {
    if (studentInfoOpen) {
      if (window.matchMedia('(max-width: 760px)').matches && window.history.state?.mobileCamuProfile) {
        window.history.back();
        return;
      }
      setStudentInfoOpen(false);
      return;
    }
    if (window.matchMedia('(max-width: 760px)').matches) {
      window.history.pushState({ ...(window.history.state || {}), mobileCamuProfile: true }, '', `${window.location.pathname}${window.location.search}#camu-profile`);
    }
    setStudentInfoOpen(true);
  };
  useEffect(() => {
    if (window.location.hash === '#semester-marksheets') {
      setPreview(records[0]);
      setShowSemesterMarksheets(true);
    }
  }, []);
  useEffect(() => {
    const syncMobileHistory = (event) => {
      const state = event.state || window.history.state || {};
      const hash = window.location.hash;
      const isCamuProfile = Boolean(state.mobileCamuProfile) || hash === '#camu-profile';
      const isSemesterPage = Boolean(state.mobileSemesterMarksheets) || hash === '#semester-marksheets';
      const keepPreview = Boolean(state.mobileCredentialPreview || state.mobileSemesterMarksheets || state.mobileCamuProfile) || hash === '#education-certificate-preview' || isSemesterPage || isCamuProfile;
      setStudentInfoOpen(isCamuProfile);
      setShowSemesterMarksheets(isSemesterPage);
      if (keepPreview) previewHistory.current = Boolean(state.mobileCredentialPreview);
      else { previewHistory.current = false; setPreview(null); }
    };
    window.addEventListener('popstate', syncMobileHistory);
    window.addEventListener('hashchange', syncMobileHistory);
    return () => {
      window.removeEventListener('popstate', syncMobileHistory);
      window.removeEventListener('hashchange', syncMobileHistory);
    };
  }, []);
  const semesterImageUrl = (semester) => assetUrl(`/semester-marksheets/sem%20${semester}.jpg`);
  const semesterVerificationUrls = [
    'https://certificates.saveetha.ac.in/docs/SECA00035289G',
    'https://certificates.saveetha.ac.in/docs/SECA00038459G',
    'https://certificates.saveetha.ac.in/docs/SECA00042023G',
    'https://certificates.saveetha.ac.in/docs/SECA00048569G',
    'https://certificates.saveetha.ac.in/docs/SECA00053414G',
    'https://certificates.saveetha.ac.in/docs/SECA00059089G',
    'https://certificates.saveetha.ac.in/docs/SECA00066710G',
    'https://certificates.saveetha.ac.in/docs/SECA00070948G',
  ];
  const downloadAllMarksheets = () => {
    const link = document.createElement('a');
    link.href = assetUrl('/semester-marksheets/All%20sem%20marksheets.pdf');
    link.download = 'All sem marksheets.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };  const shareMarksheets = async () => {
    try {
      const shareUrl = new URL(window.location.href);
      shareUrl.hash = 'semester-marksheets';
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl.toString());
      else {
        const field = document.createElement('textarea');
        field.value = shareUrl.toString();
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      setShareCopied(true);
      window.clearTimeout(shareCopiedTimer.current);
      shareCopiedTimer.current = window.setTimeout(() => setShareCopied(false), 1000);
    } catch {
      setShareCopied(false);
    }
  };
  const openPreview = (record) => {
    previewScroll.current = window.scrollY;
    if (window.matchMedia('(max-width: 760px)').matches) {
      previewHistory.current = true;
      previewScrollMode.current = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      window.history.pushState({ ...(window.history.state || {}), mobileCredentialPreview: true }, '', window.location.href);
    }
    setPreview(record);
    setZoom(1);
  };
  const closePreview = () => {
    setShowSemesterMarksheets(false);
    if (previewHistory.current && window.history.state?.mobileCredentialPreview) window.history.back();
    else setPreview(null);
  };
  useEffect(() => {
    if (!preview || !window.matchMedia('(max-width: 760px)').matches) return undefined;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = 'fixed';
    body.style.top = `-${previewScroll.current}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    return () => {
      Object.assign(body.style, previous);
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.history.scrollRestoration = 'manual';
      window.scrollTo({ top: previewScroll.current, left: 0, behavior: 'instant' });
      window.requestAnimationFrame(() => {
        window.history.scrollRestoration = previewScrollMode.current;
        root.style.scrollBehavior = previousBehavior;
      });
    };
  }, [preview]);
  return <section className="section-block page-width" id="education"><SectionHeading eyebrow="Education" title="Academic background"/><div className="education-cards">{records.map((record) => <article className={`education-card${preview?.degree === record.degree ? ' is-viewing' : ''}`} key={record.degree}><div className="education-card-top"><span className="education-date">{record.date}</span>{preview?.degree === record.degree && <span className="education-viewing"><Check size={13}/> Currently Viewing</span>}</div><h3>{record.degree}</h3><p>{record.school}</p><div className="education-card-bottom"><strong>{record.result}</strong>{preview?.degree !== record.degree && <button className="education-certificate-link" type="button" onClick={() => openPreview(record)}>View Certificate <Eye size={14}/></button>}</div></article>)}</div>{preview && <div className="education-certificate-preview" id="education-certificate-preview"><div className="mobile-preview-page-header"><button type="button" onClick={closePreview}><ArrowLeft size={16}/> Back to education</button></div><section className="education-preview-details"><h3>{preview.degree}</h3><p className="education-preview-subtitle">{preview.subtitle}</p><span className="education-record-status"><Check size={13}/>{preview.verifyUrl ? 'Official verification available' : 'Academic credential'}</span><div className="education-metadata-grid">{preview.details.map(([label, value]) => <div className={`education-metadata-item${label === 'Performance' ? ' performance' : label === 'Total Mark' ? ' total-marks' : ''}`} key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="education-certificate-actions"><a className="button button-primary education-download" href={certificateUrl(preview.certificate)} download={preview.certificate}><Download size={15}/> Download certificate</a>{preview.semesters && <button className="button button-secondary education-marksheets-button" type="button" onClick={openSemesterMarksheets}><FileText size={15}/> Semester marksheets</button>}{preview.verifyUrl && <a className="button button-secondary education-verify" href={preview.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={15}/> Verify Credential</a>}</div></section><section className="education-marks-panel"><div className="education-panel-heading"><strong>{preview.semesters ? 'Academic record' : preview.marks ? 'Marks breakdown' : 'Academic record'}</strong><span>{preview.semesters ? 'Semester results and cumulative performance' : preview.marks ? 'Subject-wise Academic Performance' : 'Degree and academic details'}</span></div>{preview.semesters ? <><div className="education-semester-table-wrap"><table className="education-semester-table"><thead><tr><th>Semester</th><th>Issue date</th><th>Credits earned</th><th>CGPA</th></tr></thead><tbody>{preview.semesters.map((row) => <tr key={row[0]}>{[row[0], row[3], row[4], row[7]].map((value, index) => <td key={`${row[0]}-${index}`}>{value}</td>)}</tr>)}</tbody></table></div><div className="education-semester-summary"><strong>Overall summary</strong><div><span>Total Credits Earned</span><b>{preview.semesterSummary[0]}</b></div><div><span>Final CGPA</span><b>{preview.semesterSummary[1]}</b><small>Academic result</small></div></div></> : preview.marks ? <><div className="education-marks-table"><div className="education-marks-header"><span>Subject</span><span>Marks obtained</span><span>Status</span></div>{preview.marks.map(([subject, score, detail]) => <div className="education-marks-row" key={subject}><span className="education-subject">{subject}</span><span className="education-score"><strong>{score}</strong><small>{detail}</small></span><strong className="education-pass">PASS</strong></div>)}</div><div className="education-aggregate"><strong>AGGREGATE TOTAL: {preview.summary[0]}</strong><span>Result: {preview.summary[1]}</span><span>{preview.summary[2]}</span><hr/><small>{preview.summary[3]}</small></div></> : <div className="education-degree-summary">{preview.details.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}</section><section className="education-preview-viewer"><div className="education-preview-toolbar"><span className="eyebrow">Certificate preview</span><button className="icon-action education-preview-close" type="button" onClick={closePreview} aria-label="Close certificate preview"><X size={18}/></button></div><div className="education-image-stage"><img src={certificateUrl(preview.certificate)} alt={`${preview.degree} certificate`} style={{ transform: `scale(${zoom})` }}/><div className="education-image-controls"><button type="button" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(1, +(value - 0.1).toFixed(1)))}><Minus size={15}/></button><span>{Math.round(zoom * 100)}%</span><button type="button" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(1.8, +(value + 0.1).toFixed(1)))}><Plus size={15}/></button><i/><button type="button" aria-label="Fit certificate to view" onClick={() => document.getElementById('education-certificate-preview')?.requestFullscreen?.()}><Maximize size={15}/></button></div></div></section></div>}{showSemesterMarksheets && <div className="semester-marksheet-page" role="dialog" aria-modal="true" aria-label="Semester marksheets">
  <div className="semester-mobile-back-bar"><button className="semester-mobile-back-button" type="button" onClick={closeSemesterMarksheets}><ArrowLeft size={16}/> Back to certificate</button><button className="semester-mobile-student-toggle" type="button" aria-expanded={studentInfoOpen} onClick={toggleStudentInfo}><img src={assetUrl('/camu/thiyagu.jpeg')} alt=""/><span>Student Info</span></button></div><header className="semester-marksheet-header">
    <button className="semester-back-button" type="button" onClick={closeSemesterMarksheets}><ArrowLeft size={16}/> Back to certificate</button>
    <div className="semester-marksheet-title"><h2>Semester marksheets</h2><div><span>B.Tech, Artificial Intelligence and Machine Learning</span><span className="semester-header-pill batch-pill">Batch 2022–2026</span><span className="semester-header-pill autonomous-pill">Autonomous</span><button className="semester-mobile-menu-trigger" type="button" aria-label="Open marksheet actions" aria-expanded={mobileActionsOpen} aria-controls="semester-mobile-actions-menu" onClick={() => setMobileActionsOpen((open) => !open)}>{mobileActionsOpen ? <X size={15}/> : <Menu size={15}/>}</button>{mobileActionsOpen && <div className="semester-mobile-actions-menu" id="semester-mobile-actions-menu"><button type="button" onClick={() => { downloadAllMarksheets(); setMobileActionsOpen(false); }}><Download size={15}/> Download All Marksheets</button><button type="button" onClick={shareMarksheets}>{shareCopied ? <Check size={15}/> : <Share2 size={15}/>} {shareCopied ? 'Link copied' : 'Share'}</button><button type="button" onClick={() => { window.print(); setMobileActionsOpen(false); }}><Printer size={15}/> Print</button></div>}</div></div>
    <div className="semester-toolbar-actions"><button className="semester-download-all" type="button" onClick={downloadAllMarksheets}><Download size={15}/> Download All Marksheets</button><button className={shareCopied ? 'semester-share-button semester-share-copied' : 'semester-share-button'} type="button" onClick={shareMarksheets}>{shareCopied ? <><Check size={15}/> Link copied</> : <><Share2 size={15}/> Share</>}</button><button className="semester-print-button" type="button" onClick={() => window.print()}><Printer size={15}/> Print</button><button className="semester-student-toggle" type="button" aria-expanded={studentInfoOpen} onClick={toggleStudentInfo}><img className="semester-student-avatar" src={assetUrl('/thiyagarajan.png')} alt=""/><span><strong>Student Info</strong><small>Student info · authentic</small></span><ArrowRight size={14}/></button></div>
    {studentInfoOpen && <div className="camu-profile-page" role="dialog" aria-modal="true" aria-label="My CAMU Information"><header className="camu-profile-header"><div className="camu-header-title"><button type="button" onClick={toggleStudentInfo} aria-label="Back to marksheets"><ArrowLeft size={20}/></button><h2>My CAMU Information</h2></div><div className="camu-user-status"><img src={assetUrl('/camu/thiyagu.jpeg')} alt=""/><span><strong>Thiyagarajan</strong><small>Saveetha Engineering College</small></span></div></header><div className="camu-profile-content"><div className="camu-profile-layout"><div className="camu-profile-left"><section className="camu-info-section camu-combined-id-card"><h3><GraduationCap size={18}/> College ID Card</h3><div className="camu-profile-hero"><div className="camu-profile-cover"><img src={assetUrl('/camu/saveetha-banner.jpg')} alt="Saveetha Engineering College, Autonomous, affiliated to Anna University"/></div><img className="camu-profile-photo" src={assetUrl('/camu/thiyagu.jpeg')} alt="Thiyagarajan profile"/><h1>THIYAGARAJAN</h1><p>B.Tech, Artificial Intelligence and Machine Learning</p><p>Saveetha Engineering College (Autonomous)</p><div className="camu-admission-grid"><span>Admission No.: <strong>22008681</strong></span><span>Roll No.: <strong>212222240110</strong></span></div></div><div className="camu-id-card-actions"><button type="button" onClick={() => setShowIdCardFull(true)}><Maximize size={14}/> View Full Size</button><a href={assetUrl('/camu/ID.jpeg')} download="Thiyagarajan-College-ID.jpeg"><Download size={14}/> Download Digital ID</a></div></section></div><div className="camu-profile-right"><section className="camu-info-section camu-personal-card"><h3><UserRound size={18}/> Personal Details</h3><div className="camu-data-grid"><div><span>Father's Name</span><strong>ARUMUGAM V</strong></div><div><span>Date of Birth</span><strong>09-Jun-2004</strong></div><div><span>Blood Group</span><strong>B +ve</strong></div><div><span>Community</span><strong>Refer community certificate</strong></div><div><span>Religion</span><strong>Refer community certificate</strong></div></div></section><section className="camu-info-section camu-contact-card"><h3><Phone size={18}/> Contact Details</h3><div className="camu-data-grid"><div><span>Phone No.</span><strong><a href="tel:9600302947">9600302947</a></strong></div><div><span>Mobile No.</span><strong><a href="tel:8870175727">8870175727</a></strong></div><div><span>Email ID</span><strong><a href={`mailto:${profile.email}`}>{profile.email}</a></strong></div></div></section><section className="camu-info-section camu-address-card"><h3><MapPin size={18}/> Address</h3><div className="camu-address-info"><span>Address</span><p>350 B w-2 Kandhasamy Chettiyar Street, Seelayampatti, Theni.</p><small>Primary Address</small></div></section></div></div></div>{showIdCardFull && <div className="camu-id-fullscreen" role="dialog" aria-modal="true" aria-label="College ID card full size"><button type="button" onClick={() => setShowIdCardFull(false)} aria-label="Close ID card"><X size={20}/></button><img src={assetUrl('/camu/ID.jpeg')} alt="Thiyagarajan college ID card full size"/></div>}</div>}
  </header>
  <div className="semester-marksheet-grid">{preview.semesters.map((record, index) => { const semester = index + 1; return <article className="semester-marksheet-card" key={record[0]}>
    <header><h3>Semester {semester}</h3><button type="button" onClick={() => setFullViewSemester(semester)}><Maximize size={14}/> Full View</button></header>
    <div className="semester-marksheet-image"><img src={semesterImageUrl(semester)} alt={`Semester ${semester} marksheet`} loading="lazy"/></div>
    <footer><div className="semester-result-pills"><span>GPA: {record[6]}</span><span>CGPA: {record[7]}</span><span>Credits: {record[4]}</span><span className="semester-pass-pill">Result: PASS</span></div><div className="semester-card-actions"><button className="semester-verify-button" type="button" onClick={() => setVerificationSemester(semester)}><ShieldCheck size={15}/> Verify Marksheet</button><a className="semester-download-button" href={semesterImageUrl(semester)} download={`Semester-${semester}-Marksheet.jpg`}><Download size={15}/> Download Marksheet</a></div></footer>
  </article>; })}</div>
  {fullViewSemester && <div className="semester-fullview" role="dialog" aria-modal="true" aria-label={`Semester ${fullViewSemester} marksheet full view`}><header><strong>Semester {fullViewSemester} marksheet</strong><button type="button" onClick={() => setFullViewSemester(null)} aria-label="Close full view"><X size={20}/></button></header><img src={semesterImageUrl(fullViewSemester)} alt={`Semester ${fullViewSemester} marksheet full view`}/></div>}
  {verificationSemester && <div className="semester-verify-modal" role="dialog" aria-modal="true" aria-label="Verify marksheet"><div><button className="semester-modal-close" type="button" onClick={() => setVerificationSemester(null)} aria-label="Close"><X size={18}/></button><div className="semester-verify-heading"><span className="semester-verify-icon"><ShieldCheck size={20}/></span><div><span className="semester-verify-kicker">ACADEMIC RECORD</span><h3>Verify Semester {verificationSemester}</h3></div></div><p>Scan the QR code from the original marksheet to verify this semester with the issuing institution.</p><div className="semester-qr-layout"><div className="semester-generated-qr"><img src={assetUrl(`/semester-qr/sem%20${verificationSemester}.png`)} alt={`Clear verification QR code for Semester ${verificationSemester}`}/></div><div className="semester-qr-copy"><strong>Scan to verify</strong><span>Open your phone camera and point it at the QR code.</span><small>QR code from the original Semester {verificationSemester} marksheet</small></div></div><div className="semester-verify-actions"><a className="semester-open-link" href={semesterVerificationUrls[verificationSemester - 1]} target="_blank" rel="noreferrer"><ExternalLink size={14}/> Open verification link</a><button type="button" onClick={() => { setVerificationSemester(null); setFullViewSemester(verificationSemester); }}><Maximize size={14}/> View full marksheet</button></div></div></div>}
</div>}</section>;
}
function Achievement() {
  const certificateUrl = (file) => assetUrl(`/certificates/${encodeURIComponent(file)}`);
  return <section className="achievement-section section-block" id="achievements"><div className="page-width"><div className="achievement-heading"><div><p className="achievement-eyebrow"><Award size={14}/> RECOGNITION</p><h2>Achievements &amp; Government Certifications</h2></div><p>Competition recognition and participation certificates from Government of India programs.</p></div>
    <div className="achievement-cards">
      <article className="achievement-card featured"><div className="achievement-card-meta"><span><Award size={14}/> FEATURED ACHIEVEMENT</span><b>Winner · First edition</b></div><a className="achievement-card-image" href={certificateUrl('IIT Madras Shaastra Techathon.png')} target="_blank" rel="noreferrer" aria-label="Open IIT Madras Shaastra Techathon certificate"><img src={certificateUrl('IIT Madras Shaastra Techathon.png')} alt="IIT Madras Shaastra Techathon 2024 certificate of recognition" loading="lazy"/></a><div className="achievement-card-copy"><h3>IIT Madras Shaastra Techathon 2024</h3><p>Thiyagarajan A. of team SEC AI LEGENDS from Saveetha Engineering College was recognized as a winner of the first edition of the IIT Madras Shaastra Techathon 2024.</p><div className="achievement-tags"><span>IIT Madras Shaastra</span><span>Saveetha Engineering College</span></div></div></article>
      <article className="achievement-card government"><div className="achievement-card-meta"><span><ShieldCheck size={14}/> GOVERNMENT CERTIFICATION</span><b>Government Quiz Participation</b></div><a className="achievement-card-image" href={certificateUrl('Drug Free India.jpg')} target="_blank" rel="noreferrer" aria-label="Open Drug-Free India Awareness Quiz certificate"><img src={certificateUrl('Drug Free India.jpg')} alt="Drug-Free India Awareness Quiz certificate" loading="lazy"/></a><div className="achievement-card-copy"><h3>Drug-Free India Awareness Quiz</h3><p>Issued by MyGov &amp; Narcotics Control Bureau (NCB)</p><div className="achievement-tags"><span>Topic: Drug Awareness &amp; Prevention</span></div></div></article>
      <article className="achievement-card government"><div className="achievement-card-meta"><span><ShieldCheck size={14}/> GOVERNMENT CERTIFICATION</span><b>Government Quiz Participation</b></div><a className="achievement-card-image" href={certificateUrl('Social justice and Empowerment.jpg')} target="_blank" rel="noreferrer" aria-label="Open Dr. B.R. Ambedkar Quiz 2024 certificate"><img src={certificateUrl('Social justice and Empowerment.jpg')} alt="Dr. B.R. Ambedkar Quiz 2024 certificate" loading="lazy"/></a><div className="achievement-card-copy"><h3>Dr. B.R. Ambedkar Quiz 2024</h3><p>Issued by Department of Social Justice &amp; Empowerment and MyGov</p><div className="achievement-tags"><span>Topic: Indian Constitution &amp; Dr. B.R. Ambedkar</span></div></div></article>
    </div>
  </div></section>;
}

function ResumeSection() {
  const [showResume, setShowResume] = useState(false);
  const resumeScroll = React.useRef(0);
  const resumeHistory = React.useRef(false);
  const resumeScrollMode = React.useRef('auto');
  useEffect(() => {
    if (!showResume || !window.matchMedia('(max-width: 760px)').matches) return undefined;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = 'fixed'; body.style.top = `-${resumeScroll.current}px`; body.style.width = '100%'; body.style.overflow = 'hidden';
    const handlePopState = () => { resumeHistory.current = false; setShowResume(false); };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      Object.assign(body.style, previous);
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.history.scrollRestoration = resumeScrollMode.current;
      window.scrollTo({ top: resumeScroll.current, left: 0, behavior: 'instant' });
      requestAnimationFrame(() => { root.style.scrollBehavior = previousBehavior; });
    };
  }, [showResume]);
  function openResume() {
    if (window.matchMedia('(max-width: 760px)').matches) {
      if (showResume) {
        closeResume();
        return;
      }
      resumeScroll.current = window.scrollY;
      resumeScrollMode.current = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      resumeHistory.current = true;
      window.history.pushState({ ...(window.history.state || {}), mobileResumeViewer: true }, '', `${window.location.pathname}${window.location.search}#resume-preview`);
      setShowResume(true);
      return;
    }
    setShowResume((visible) => !visible);
  }
  function closeResume() {
    if (resumeHistory.current && window.history.state?.mobileResumeViewer) window.history.back();
    else setShowResume(false);
  }
  return <section className="resume-section section-block" id="resume"><div className="page-width"><div className="resume-card"><div className="resume-card-copy"><span className="resume-kicker"><i/> Resume &amp; expertise</span><h2>More about my <span>experience</span> and <em>skills.</em></h2><p className="resume-description">Explore my background, key technical strengths, and project history, or download a portable PDF.</p><div className="resume-focus"><strong>Areas of focus:</strong><span>AI &amp; Machine Learning</span><span>Full-Stack Development</span><span>Computer Vision</span><small><Activity size={14}/> Updated 2026</small></div></div><div className="resume-card-actions"><div className="resume-primary-actions"><button className="resume-view-button" type="button" onClick={openResume} aria-expanded={showResume} aria-controls="resume-preview"><Eye size={16}/><span>{showResume ? 'Hide Resume' : 'View Resume'}</span></button><ResumeLink className="resume-download-button" label="Download PDF"/></div><div className="resume-secondary-actions"><a href="#experience"><FileText size={15}/> Quick overview</a><span>or</span><button type="button" onClick={openResume}><Code2 size={15}/> Interactive CV</button><a className="resume-linkedin" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={16}/></a></div></div></div>{showResume && <div className="resume-viewer" id="resume-preview"><div className="mobile-resume-header"><button type="button" onClick={closeResume}><ArrowLeft size={16}/> Back to Resume</button><ResumeLink label="Download PDF"/></div><div className="mobile-resume-image-scroll"><img src={assetUrl("/resume-pages/page-1.png")} alt="Thiyagarajan A. resume"/></div><iframe src={`${assetUrl(resume)}#toolbar=1&navpanes=0&view=FitH`} title="Thiyagarajan resume" loading="lazy"/></div>}</div></section>;
}

function Certificates() {
  const [showAll, setShowAll] = useState(false);
  return <section className="section-block section-tint" id="certificates"><div className="page-width"><SectionHeading eyebrow="Professional development" title="Certificates" description="Certificates and courses completed across software, AI, and related subjects."/><div className={`certificate-grid${showAll ? ' show-all-mobile' : ''}`}>{certificates.map(({ file, title, url }, index) => { const path = `/certificates/${encodeURIComponent(file).replaceAll('%2B', '+')}`; return <a className={`certificate-card${index >= 5 ? ' mobile-extra-certificate' : ''}`} href={url || assetUrl(path)} target="_blank" rel="noreferrer" key={file}><img src={assetUrl(path)} alt={`${title} certificate`} loading="lazy"/><span>{title}<ArrowUpRight size={14}/></span></a>; })}</div><button className="mobile-certificate-toggle" type="button" aria-expanded={showAll} onClick={() => setShowAll((visible) => !visible)}>{showAll ? 'Show fewer certificates' : 'Show more certificates'}</button></div></section>;
}

const dsaTopics = [...new Set(['Arrays', 'Strings', 'Linked Lists', 'Stack', 'Queue', 'Binary Search', 'Trees', 'Graphs', 'Dynamic Programming', 'Greedy', 'Backtracking', 'Sliding Window', 'Recursion', 'Sorting', 'Searching', 'Web Development', 'CSS', 'JavaScript', ...leetcodeSolvedProblems.map((problem) => problem.topic), ...guviCodeKataSolvedProblems.map((problem) => problem.topic)])];
const dsaPlatforms = ['LeetCode', 'GeeksforGeeks', 'GUVI WebKata', 'GUVI CodeKata', 'HackerRank', 'CodeChef', 'Other'];
const blankProblem = { name: '', link: '', topic: 'Arrays', difficulty: 'Medium', platform: 'LeetCode', date: new Date().toISOString().slice(0, 10), minutes: 30, notes: '', solved: false };
const guviHtmlProblems = [
  [252,'Paragraph tag','Easy',10],[253,'Paragraph','Easy',10],[254,'canvas','Easy',10],[255,'List','Easy',10],[256,'Quotes','Easy',10],[257,'textarea','Easy',10],[258,'DropDownList','Easy',10],[259,'heading','Easy',10],[260,'bold','Easy',10],[262,'text-indent','Easy',10],[263,'word-spacing','Easy',10],[264,'subscript','Easy',10],[266,'font-family','Easy',10],[267,'bold,italic','Easy',10],[268,'a tag','Easy',10],[269,'buttons','Easy',10],[270,'div','Easy',10],[271,'h1','Easy',10],[272,'underline','Easy',10],[273,'paragraph','Easy',10],[275,'border','Easy',10],[276,'pagination','Easy',10],[277,'border','Easy',10],[278,'border','Easy',10],[279,'border','Easy',10],[281,'paragraph','Easy',10],[282,'list','Easy',10],[284,'paragraph','Easy',10],[285,'div','Easy',10],[286,'paragraph','Easy',10],
  [1,'Paragraph','Easy',20],[2,'Heading','Easy',20],[56,'create a heading and paragraph','Easy',20],[57,'create colourful heading','Easy',20],[58,'Create heading and paragraph with background colours','Easy',20],[86,'Bold Text','Easy',20],[88,'Ordered list','Easy',20],[91,'display inline','Easy',20],[95,'Underline the text','Easy',20],[96,'heading','Easy',20],[98,'mark','Easy',20],[99,'superscript','Easy',20],[100,'subscript','Easy',20],[101,'Separation','Easy',20],[119,'HTML TABLE','Easy',20],[261,'text-transform','Easy',20],[265,'superscript','Easy',20],[274,'border','Easy',20],[283,'paragraph','Easy',20],
  [3,'Bold','Medium',30],[10,'Ordered List','Medium',30],[11,'Ordered List','Medium',30],[12,'Ordered List','Medium',30],[13,'Ordered List','Medium',30],[14,'Unordered List','Medium',30],[15,'Unordered List','Medium',30],[16,'Unordered List','Medium',30],[17,'Unordered List','Medium',30],[24,'Open in New tab','Medium',30],[25,'Italic','Medium',30],[26,'Underline','Medium',30],[40,'Button','Medium',30],[61,'Create a heading with emoji','Medium',30],[63,'Print a paragraph using JavaScript','Medium',30],[72,'CSS Selectors','Medium',30],[73,'CSS Margins','Medium',30],[75,'CSS Padding','Medium',30],[79,'HTML List','Medium',30],[80,'HTML List','Medium',30],[89,'Align text','Medium',30],[112,'Forms','Medium',30],[113,'Radio button','Medium',30],[120,'HTML iframe','Medium',30],
  [19,'Links','Medium',40],[45,'Addition','Medium',40],[62,'Increase the font size using class','Medium',40],[64,'Create two variables','Medium',40],[67,'Javascript For loop','Medium',40],[71,'Javascript array','Medium',40],[76,'CSS Pseudo element','Medium',40],[280,'paragraph','Medium',40],
  [66,'Javascript array','Hard',50],[77,'CSS Input Field','Hard',50],[78,'CSS italics','Hard',50],[81,'HTML Form','Hard',50],[82,'HTML Form','Hard',50],[84,'HTML Canvas','Hard',50],[85,'HTML SVG (Scalar Vector Graphics)','Hard',50],
].map(([number, name, difficulty, coins]) => ({ id: `guvi-webkata-${number}`, name: `${number}. ${name}`, link: '', topic: 'Web Development', difficulty, platform: 'GUVI WebKata', date: '', minutes: 0, notes: `${coins} Geekcoins · GUVI WebKata`, solved: true }));
const guviCssProblems = [
  ...[[126,'flex-direction'],[128,'flex-direction'],[130,'flex-wrap property'],[131,'flex-wrap'],[132,'flex-wrap'],[133,'flex-direction'],[135,'flex-flow'],[137,'flex-flow'],[138,'flex'],[140,'flex-box'],[141,'flex-box'],[142,'flex-box'],[143,'flex-box'],[144,'flex-box'],[145,'flex-box'],[146,'flex-box'],[147,'flex-box'],[148,'flex-box'],[149,'flex-box'],[150,'flex-box'],[151,'flex-box'],[152,'flex-direction'],[154,'flex-box'],[158,'flex-box'],[159,'flex-box'],[160,'flex-box'],[161,'flex-box'],[162,'flex-box'],[163,'flex-box'],[164,'grids'],[166,'grid'],[167,'grids'],[168,'grids'],[169,'grids'],[170,'grids'],[171,'grids'],[172,'grids'],[174,'grids'],[175,'grids'],[176,'grids'],[177,'grids'],[178,'grids'],[179,'grids'],[180,'grids'],[183,'grids'],[184,'grids'],[186,'grids'],[187,'grids'],[188,'grids'],[190,'grids'],[191,'grids'],[192,'grids'],[193,'grids'],[194,'grids'],[195,'grids'],[197,'grids'],[198,'grids'],[199,'grids'],[202,'grids'],[203,'grids'],[205,'grids']].map(([number,name]) => [number,name,'Easy',10]),
  ...[[87,'font-size'],[90,'opacity'],[91,'display inline'],[97,'font-family'],[104,'Capitalize'],[105,'lowercase'],[106,'spacing'],[107,'Shadow'],[118,'Button'],[121,'Padding'],[122,'Decorate'],[124,'Flex-box'],[125,'flex-box'],[129,'flex-direction'],[155,'flex-box'],[196,'grids'],[200,'grids']].map(([number,name]) => [number,name,'Easy',20]),
  ...[[4,'Color it'],[27,'Rounded Square'],[31,'Padding'],[32,'Left Padding'],[33,'Top Padding'],[34,'Bottom Padding'],[59,'colour using Internal CSS style'],[72,'CSS Selectors'],[73,'CSS Margins'],[75,'CSS Padding'],[89,'Align text'],[116,'Button'],[117,'Button'],[127,'flex-box'],[156,'flex-box'],[157,'flex-box'],[182,'grids'],[185,'grids']].map(([number,name]) => [number,name,'Medium',30]),
  ...[[5,'Color it'],[6,'Make it big'],[18,'Change the colour'],[20,'Alignment'],[22,'Alignment'],[28,'Border'],[29,'Background color'],[62,'Increase the font size using class'],[76,'CSS Pseudo element'],[139,'flex-box']].map(([number,name]) => [number,name,'Medium',40]),
  ...[[47,'Gradient'],[48,'Gradient'],[49,'Gradient'],[50,'Gradient'],[51,'Gradient'],[52,'Gradient'],[53,'Gradient'],[54,'Gradient'],[55,'Gradient'],[78,'CSS italics'],[181,'grids']].map(([number,name]) => [number,name,'Hard',50]),
].map(([number, name, difficulty, coins]) => ({ id: `guvi-webkata-css-${number}`, name: `${number}. ${name}`, link: '', topic: 'CSS', difficulty, platform: 'GUVI WebKata', date: '', minutes: 0, notes: `${coins} Geekcoins · GUVI WebKata`, solved: true }));
const guviJavaScriptProblems = [
  ...[[92,'set text color'],[93,'length'],[109,'Addition']].map(([number,name]) => [number,name,'Easy',20]),
  ...[[41,'innerHTML'],[42,'display'],[63,'Print a paragraph using JavaScript'],[65,'Dynamic HTML Elements'],[68,'Getting value of select tag'],[69,'Getting value of radio button'],[70,'Calculator - Multiplication'],[94,'string comparison'],[108,'Join'],[110,'Condition'],[115,'Ceil of a number'],[123,'Boolean']].map(([number,name]) => [number,name,'Medium',30]),
  ...[[7,'color it'],[8,'Increase Size'],[9,'Background'],[21,'Alignment'],[23,'Alignment'],[30,'Background color'],[43,'display'],[44,'Insert content'],[45,'Addition'],[46,'Arithmetic operation'],[64,'Create two variables'],[67,'Javascript For loop'],[71,'Javascript array']].map(([number,name]) => [number,name,'Medium',40]),
  ...[[60,'Display Date using JS'],[66,'Javascript array']].map(([number,name]) => [number,name,'Hard',50]),
].map(([number, name, difficulty, coins]) => ({ id: `guvi-webkata-js-${number}`, name: `${number}. ${name}`, link: '', topic: 'JavaScript', difficulty, platform: 'GUVI WebKata', date: '', minutes: 0, notes: `${coins} Geekcoins · GUVI WebKata`, solved: true }));
function loadPracticeRows() {
  let rows = [];
  try { rows = JSON.parse(localStorage.getItem('thiyagu-dsa-v1') || '[]'); } catch { /* Recover if saved practice data is malformed. */ }
  try {
    if (localStorage.getItem('thiyagu-guvi-webkata-import-v1') !== 'done') {
      const existing = new Set(rows.map((row) => row.id));
      rows = [...rows, ...guviHtmlProblems.filter((row) => !existing.has(row.id))];
      localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows));
      localStorage.setItem('thiyagu-guvi-webkata-import-v1', 'done');
    }
  } catch { /* Browser storage may be disabled. */ }
  try {
    if (localStorage.getItem('thiyagu-guvi-javascript-import-v1') !== 'done') {
      const existing = new Set(rows.map((row) => row.id));
      rows = [...rows, ...guviJavaScriptProblems.filter((row) => !existing.has(row.id))];
      localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows));
      localStorage.setItem('thiyagu-guvi-javascript-import-v1', 'done');
    }
  } catch { /* Browser storage may be disabled. */ }
  try {
    if (localStorage.getItem('thiyagu-leetcode-import-v1') !== 'done') {
      const existing = new Set(rows.map((row) => row.id));
      rows = [...rows, ...leetcodeSolvedProblems.filter((row) => !existing.has(row.id))];
      localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows));
      localStorage.setItem('thiyagu-leetcode-import-v1', 'done');
    }
  } catch { /* Browser storage may be disabled. */ }
  try {
    if (localStorage.getItem('thiyagu-guvi-codekata-import-v1') !== 'done') {
      const existing = new Set(rows.map((row) => row.id));
      rows = [...rows, ...guviCodeKataSolvedProblems.filter((row) => !existing.has(row.id))];
      localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows));
      localStorage.setItem('thiyagu-guvi-codekata-import-v1', 'done');
    }
  } catch { /* Browser storage may be disabled. */ }
  try {
    if (localStorage.getItem('thiyagu-leetcode-notes-format-v1') !== 'done') {
      rows = rows.map((row) => row.platform === 'LeetCode' && row.notes?.includes(' ? Accepted ? ')
        ? { ...row, notes: row.notes.replaceAll(' ? Accepted ? ', ' | Accepted | ') }
        : row);
      localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows));
      localStorage.setItem('thiyagu-leetcode-notes-format-v1', 'done');
    }
  } catch { /* Browser storage may be disabled. */ }
  try {
    if (localStorage.getItem('thiyagu-guvi-css-import-v1') !== 'done') {
      const existing = new Set(rows.map((row) => row.id));
      rows = [...rows, ...guviCssProblems.filter((row) => !existing.has(row.id))];
      localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows));
      localStorage.setItem('thiyagu-guvi-css-import-v1', 'done');
    }
  } catch { /* Browser storage may be disabled. */ }
  return rows;
}
const localDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

function makeSampleCounts(length, seed, monthly = false) {
  let state = seed >>> 0;
  const random = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
  return Array.from({ length }, () => monthly ? 8 + Math.floor(random() * 24) : (random() < 0.38 ? 0 : 1 + Math.floor(random() * 4)));
}

function getStreaks(solvedRows) {
  const dates = [...new Set(solvedRows.map((row) => row.date).filter(Boolean))].sort();
  if (!dates.length) return { current: 0, longest: 0 };
  let longest = 1;
  let run = 1;
  for (let i = 1; i < dates.length; i += 1) {
    const previous = new Date(`${dates[i - 1]}T12:00:00`);
    const current = new Date(`${dates[i]}T12:00:00`);
    const gap = Math.round((current - previous) / 86400000);
    run = gap === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }
  const completed = new Set(dates);
  const today = new Date();
  if (!completed.has(localDateKey(today))) today.setDate(today.getDate() - 1);
  let current = 0;
  while (completed.has(localDateKey(today))) { current += 1; today.setDate(today.getDate() - 1); }
  return { current, longest };
}

function practiceDetails(row) {
  return [row.topic, row.platform, row.date || null, row.minutes ? `${row.minutes} min` : null].filter(Boolean).join(' · ');
}

function PeriodChart({ values, accent = 'blue' }) {
  const max = Math.max(1, ...values.map((item) => item.count));
  return <div className="period-chart">{values.map((item) => <div className="period-column" key={item.label} title={`${item.label}: ${item.count}`}><strong>{item.count}</strong><div className="period-bar"><i className={accent} style={{ height: `${Math.max(item.count ? 8 : 2, (item.count / max) * 100)}%` }}/></div><span>{item.label}</span></div>)}</div>;
}

function Tracker() {
  const [rows, setRows] = useState(loadPracticeRows);
  const [form, setForm] = useState(blankProblem);
  const [editing, setEditing] = useState(null);
  const [modal, setModal] = useState(false);
  const [difficulty, setDifficulty] = useState('All');
  const [status, setStatus] = useState('All');
  const [topic, setTopic] = useState('All topics');
  const [platform, setPlatform] = useState('All platforms');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showProblemLog, setShowProblemLog] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const sampleHeatCounts = useMemo(() => makeSampleCounts(182, 76241), []);
  const sampleMonthCounts = useMemo(() => makeSampleCounts(6, 18042, true), []);
  const samplePracticeMetrics = useMemo(() => {
    const [hourSample, currentSample, longestSample] = makeSampleCounts(3, 52173, true);
    const currentDays = 1 + (currentSample % 12);
    return { hours: `${(hourSample + 0.6).toFixed(1)}`, current: `${currentDays} days`, longest: `${currentDays + 1 + (longestSample % 14)} days` };
  }, []);

  useEffect(() => { try { localStorage.setItem('thiyagu-dsa-v1', JSON.stringify(rows)); } catch { /* Browser storage may be disabled. */ } }, [rows]);
  useEffect(() => { setPage(1); }, [difficulty, status, topic, platform]);

  const solvedRows = useMemo(() => rows.filter((row) => row.solved), [rows]);
  const streaks = useMemo(() => getStreaks(solvedRows), [solvedRows]);
  const hours = (solvedRows.reduce((total, row) => total + (Number(row.minutes) || 0), 0) / 60).toFixed(1);
  const counts = Object.fromEntries(['Easy', 'Medium', 'Hard'].map((level) => [level, solvedRows.filter((row) => row.difficulty === level).length]));
  const activityStart = new Date(); activityStart.setDate(activityStart.getDate() - 181);
  const activityStartKey = localDateKey(activityStart);
  const hasRecentActivity = solvedRows.some((row) => row.date && row.date >= activityStartKey && row.date <= localDateKey(new Date()));
  const hasLoggedTime = solvedRows.some((row) => Number(row.minutes) > 0);
  const visibleRows = rows.filter((row) => (difficulty === 'All' || row.difficulty === difficulty)
    && (status === 'All' || (status === 'Completed' ? row.solved : !row.solved))
    && (topic === 'All topics' || row.topic === topic)
    && (platform === 'All platforms' || row.platform === platform)).sort((a, b) => b.date.localeCompare(a.date));
  const pageCount = Math.max(1, Math.ceil(visibleRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const firstPageInWindow = Math.floor((currentPage - 1) / 5) * 5 + 1;
  const lastPageInWindow = Math.min(pageCount, firstPageInWindow + 4);
  const firstMobilePage = Math.floor((currentPage - 1) / 3) * 3 + 1;
  const lastMobilePage = Math.min(pageCount, firstMobilePage + 2);
  const pagedRows = visibleRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const monthly = useMemo(() => Array.from({ length: 6 }, (_, index) => {
    const date = new Date(); date.setDate(1); date.setMonth(date.getMonth() - 5 + index);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const actualCount = solvedRows.filter((row) => row.date.startsWith(key)).length;
    return { label: date.toLocaleString('en', { month: 'short' }), count: hasRecentActivity ? actualCount : sampleMonthCounts[index] };
  }), [solvedRows, hasRecentActivity, sampleMonthCounts]);
  const heatDays = useMemo(() => {
    const totals = {};
    solvedRows.forEach((row) => { totals[row.date] = (totals[row.date] || 0) + 1; });
    return Array.from({ length: 182 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - 181 + index); const key = localDateKey(date); return { key, count: hasRecentActivity ? totals[key] || 0 : sampleHeatCounts[index] }; });
  }, [solvedRows, hasRecentActivity, sampleHeatCounts]);
  const topicCounts = dsaTopics.map((name) => ({ name, count: solvedRows.filter((row) => row.topic === name).length })).filter((item) => item.count).sort((a, b) => b.count - a.count).slice(0, 5);

  function openNewProblem() { setEditing(null); setForm({ ...blankProblem, date: localDateKey(new Date()) }); setModal(true); }
  function saveProblem(event) {
    event.preventDefault();
    if (!form.name.trim()) return;
    const record = { ...form, id: editing || crypto.randomUUID(), name: form.name.trim(), minutes: Number(form.minutes) || 0 };
    setRows((current) => editing ? current.map((row) => row.id === editing ? record : row) : [record, ...current]);
    setModal(false); setEditing(null); setForm(blankProblem);
  }
  function editProblem(row) { setForm({ ...row }); setEditing(row.id); setModal(true); }

  return <section className="section-block tracker-section" id="tracker"><div className="page-width"><SectionHeading eyebrow="Practice dashboard" title="DSA and coding tracker" description="Track your problem-solving practice. Records are saved in this browser and are not synced to other devices."/>
    <LeetCodeSection />
    <GuviWebKata />
    <GuviCodeKata />
    <div className="tracker-dashboard">
      <div className="tracker-dashboard-head"><div><span className="tracker-status-dot"/> Personal practice data <span className="tracker-divider">/</span> Saved in this browser</div><div className="tracker-head-actions"><button className="button button-secondary mobile-analytics-toggle" type="button" aria-expanded={showAnalytics} onClick={() => setShowAnalytics((visible) => !visible)}><Eye size={15}/>{showAnalytics ? 'Hide activity' : 'View activity'}</button><button className="button button-primary" onClick={openNewProblem}><Plus size={16}/> Add a problem</button></div></div>
      <div className="tracker-metrics"><Metric label="Problems solved" value={solvedRows.length}/><Metric label="Easy" value={counts.Easy}/><Metric label="Medium" value={counts.Medium}/><Metric label="Hard" value={counts.Hard}/><Metric label="Coding hours" value={hasLoggedTime ? hours : samplePracticeMetrics.hours}/><Metric label="Current streak" value={hasRecentActivity ? `${streaks.current} days` : samplePracticeMetrics.current}/><Metric label="Longest streak" value={hasRecentActivity ? `${streaks.longest} days` : samplePracticeMetrics.longest}/></div>
      <div className={`tracker-analytics${showAnalytics ? ' mobile-open' : ''}`}><article className="analytics-card heat-card"><div className="analytics-heading"><div><h3>Daily activity</h3><p>{hasRecentActivity ? 'Completed problems · last 6 months' : 'Sample activity · last 6 months'}</p></div><span className="analytics-total">{hasRecentActivity ? `${solvedRows.length} solved` : 'Illustrative'}</span></div><div className="heatmap">{heatDays.map((day) => <i className={`heat-cell level-${Math.min(day.count, 4)}`} key={day.key} title={`${hasRecentActivity ? '' : 'Sample · '}${day.key}: ${day.count} ${hasRecentActivity ? 'solved' : 'sample'}`} aria-label={`${hasRecentActivity ? '' : 'Sample activity: '}${day.count} on ${day.key}`}/>)}</div><div className="heatmap-scale"><span>Less</span><i className="level-0"/><i className="level-1"/><i className="level-2"/><i className="level-3"/><i className="level-4"/><span>More</span></div></article>
        <article className="analytics-card"><div className="analytics-heading"><div><h3>Monthly activity</h3><p>{hasRecentActivity ? 'Problems solved by month' : 'Sample counts by month'}</p></div></div><PeriodChart values={monthly}/></article>
        <article className="analytics-card"><div className="analytics-heading"><div><h3>Difficulty distribution</h3><p>Solved problems</p></div></div><div className="difficulty-chart">{['Easy', 'Medium', 'Hard'].map((level) => <div className="difficulty-row" key={level}><span>{level}</span><div><i className={`difficulty-fill ${level.toLowerCase()}`} style={{ width: `${solvedRows.length ? (counts[level] / solvedRows.length) * 100 : 0}%` }}/></div><strong>{counts[level]}</strong></div>)}</div></article>
        <article className="analytics-card"><div className="analytics-heading"><div><h3>Topics practiced</h3><p>Completed problems by topic</p></div></div>{topicCounts.length ? <div className="topic-chart">{topicCounts.map((item) => <div className="topic-row" key={item.name}><div><span>{item.name}</span><strong>{item.count}</strong></div><div><i style={{ width: `${(item.count / topicCounts[0].count) * 100}%` }}/></div></div>)}</div> : <p className="analytics-empty">Your topic breakdown will appear as you log completed problems.</p>}</article>
      </div>
      <div className="problem-manager"><div className="manager-heading"><div><h3>Problem log</h3><p>{visibleRows.length} {visibleRows.length === 1 ? 'problem' : 'problems'}</p></div><button className="button button-secondary problem-log-toggle" type="button" aria-expanded={showProblemLog} aria-controls="problem-log-content" onClick={() => setShowProblemLog((visible) => !visible)}><Eye size={15}/>{showProblemLog ? 'Hide problems' : 'View problems'}</button></div>
        <div id="problem-log-content" hidden={!showProblemLog}><div className="filter-controls"><select aria-label="Filter by topic" value={topic} onChange={(event) => setTopic(event.target.value)}><option>All topics</option>{dsaTopics.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by platform" value={platform} onChange={(event) => setPlatform(event.target.value)}><option>All platforms</option>{dsaPlatforms.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>{['All', 'Easy', 'Medium', 'Hard'].map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by completion" value={status} onChange={(event) => setStatus(event.target.value)}>{['All', 'Completed', 'Pending'].map((item) => <option key={item}>{item}</option>)}</select></div>
        {visibleRows.length ? <><div className="problem-list">{pagedRows.map((row) => <article className="problem-row" key={row.id}><button className={row.solved ? 'problem-check is-checked' : 'problem-check'} onClick={() => setRows((current) => current.map((item) => item.id === row.id ? { ...item, solved: !item.solved } : item))} aria-label={row.solved ? 'Mark pending' : 'Mark completed'}>{row.solved && <Check size={13}/>}</button><div className="problem-main"><div><strong>{row.name}</strong>{row.link && <a href={row.link} target="_blank" rel="noreferrer" aria-label="Open problem"><ExternalLink size={13}/></a>}</div><span>{practiceDetails(row)}</span>{row.notes && <p>{row.notes}</p>}</div><span className={`difficulty-label ${row.difficulty.toLowerCase()}`}>{row.difficulty}</span><span className={row.solved ? 'completion-tag completed' : 'completion-tag'}>{row.solved ? 'Completed' : 'Pending'}</span><button className="icon-action" onClick={() => editProblem(row)} aria-label={`Edit ${row.name}`}><FileText size={15}/></button><button className="icon-action delete-action" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))} aria-label={`Delete ${row.name}`}><Trash2 size={15}/></button></article>)}</div><div className="problem-pagination"><label><span className="sr-only">Problems per page</span><select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }}><option value={10}>10 per page</option><option value={15}>15 per page</option><option value={30}>30 per page</option><option value={50}>50 per page</option></select></label><nav className="desktop-pagination" aria-label="Problem log pages"><button aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>&lsaquo;</button>{Array.from({ length: lastPageInWindow - firstPageInWindow + 1 }, (_, index) => firstPageInWindow + index).map((number) => <button key={number} className={currentPage === number ? 'active' : ''} aria-current={currentPage === number ? 'page' : undefined} onClick={() => setPage(number)}>{number}</button>)}<button aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>&rsaquo;</button></nav><nav className="mobile-pagination" aria-label="Problem log pages"><button aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>&lsaquo;</button>{Array.from({ length: lastMobilePage - firstMobilePage + 1 }, (_, index) => firstMobilePage + index).map((number) => <button key={number} className={currentPage === number ? 'active' : ''} aria-current={currentPage === number ? 'page' : undefined} onClick={() => setPage(number)}>{number}</button>)}<button aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>&rsaquo;</button></nav></div></> : <div className="problem-empty"><Code2 size={22}/><strong>{rows.length ? 'No problems match these filters.' : 'Your practice log is ready.'}</strong><span>{rows.length ? 'Change a filter to see more problems.' : 'Add your first problem to start tracking your progress.'}</span>{!rows.length && <button className="button button-secondary" onClick={openNewProblem}><Plus size={15}/> Add a problem</button>}</div>}
        </div>
      </div>
    </div>
  </div>{modal && <ProblemModal form={form} setForm={setForm} editing={editing} onSave={saveProblem} onClose={() => setModal(false)}/>}</section>;
}

function LeetCodeSummary() {
  return <div className="leetcode-progress" aria-label="LeetCode progress summary">
    <div className="leetcode-overall-card"><div className="leetcode-total"><span>Total Solved</span><div><i aria-hidden="true"/><strong>93 <small>Problems</small></strong></div></div><div className="leetcode-beats"><span>Beats <strong>78.3%</strong></span><i><b/></i></div></div>
    <div className="leetcode-difficulty"><div><span>Easy: <strong>33</strong></span></div><div><span>Medium: <strong>35</strong></span></div><div><span>Hard: <strong>25</strong></span></div></div>
    <div className="leetcode-summary-stats"><div className="leetcode-stat"><span>Submissions</span><strong>168</strong></div><div className="leetcode-stat acceptance"><span>Acceptance</span><strong>77.4<small>%</small></strong></div></div>
  </div>;
}

function LeetCodeSection() {
  const [showTopics, setShowTopics] = useState(false);
  const topics = [['Array',42,'▤'],['String',20,'T'],['Math',9,'%'],['Dynamic Programming',6,'✣'],['Tree',6,'♧'],['Linked List',3,'⌁'],['Binary Search',2,'⌕'],['Graph (DFS/BFS)',2,'❀'],['Backtracking',1,'↔'],['Trie',1,'◇'],['Queue',1,'≡']];
  return <div className="guvi-panel leetcode-panel" id="leetcode"><div className="leetcode-layout"><div className="leetcode-left"><span className="guvi-kicker">LEETCODE · PRACTICE PROGRESS</span><h3 className="leetcode-title"><img className="leetcode-logo" src={assetUrl('/logos/leetcode.svg')} alt=""/>LeetCode</h3><LeetCodeSummary/></div><div className={`leetcode-topic-box${showTopics ? ' mobile-open' : ''}`} aria-label="Problems solved by topic"><div className="leetcode-topic-heading"><div><h4>Problems solved by topic</h4><p>11 topics</p></div><button className="mobile-card-toggle leetcode-topic-toggle" type="button" aria-expanded={showTopics} onClick={() => setShowTopics((visible) => !visible)}>{showTopics ? 'Hide topics' : 'View topics'}</button></div><div className="leetcode-topic-grid">{topics.map(([name,count,glyph],index) => <div className="leetcode-topic-item" key={name}><div className="leetcode-topic-label"><span className={`leetcode-topic-icon tone-${index%6}`}>{glyph}</span><span className="leetcode-topic-name">{name}</span></div><strong>{count} <small>{count === 1 ? 'problem' : 'problems'}</small></strong></div>)}</div></div></div></div>;
}

const webKataTracks = [
  { name: 'HTML', mark: '5', tone: 'html', solved: '87/92', coins: '2,060/2,214', submissions: '610,042' },
  { name: 'CSS', mark: '3', tone: 'css', solved: '117/133', coins: '2,440/2,830', submissions: '399,154' },
  { name: 'JavaScript', mark: 'JS', tone: 'javascript', solved: '30/30', coins: '1,040/1,040', submissions: '112,353' },
  { name: 'Bootstrap', mark: 'B', tone: 'bootstrap', solved: '0/46', coins: '0/1,090', submissions: '55,705' },
];

function GuviWebKata() {
  const [showDetails, setShowDetails] = useState(false);
  const levels = [{ name: 'Easy', value: 79.01 }, { name: 'Medium', value: 71.84 }, { name: 'Hard', value: 85.71 }];
  return <div className="guvi-panel">
    <div className="guvi-intro"><div><span className="guvi-kicker guvi-kicker-brand"><img className="guvi-logo" src={assetUrl('/logos/guvi.svg')} alt="GUVI"/><span>GUVI · FRONT-END PRACTICE</span></span><h3>WebKata</h3><p>Front-end practice tasks in HTML, CSS, and JavaScript, completed in GUVI’s cloud based learning environment.</p></div>
      <div className="guvi-overview"><div className="guvi-overview-metric"><span>Solved</span><strong>76.92%</strong><i><b style={{ width: '76.92%' }}/></i></div><div className="guvi-overview-metric"><span>Attempted</span><strong>77.27%</strong><i><b style={{ width: '77.27%' }}/></i></div>
        <div className="guvi-difficulties">{levels.map(level => <div key={level.name}><span>{level.name}</span><strong>{level.value}%</strong><i><b className={level.name.toLowerCase()} style={{ width: `${level.value}%` }}/></i></div>)}</div>
      </div>
    </div>
    <button className="mobile-webkata-toggle" type="button" aria-expanded={showDetails} onClick={() => setShowDetails((visible) => !visible)}><Eye size={15}/>{showDetails ? 'Hide details' : 'View details'}</button><div className={`guvi-track-grid${showDetails ? ' mobile-open' : ''}`}>{webKataTracks.map(track => <article className={`guvi-track-card ${track.tone}`} key={track.name}>
      <div className="guvi-track-brand"><span aria-hidden="true">{track.mark}</span><strong>{track.name}</strong></div>
      <div className="guvi-track-stats"><div><span>Solved</span><strong>{track.solved}</strong></div><div><span>Geekcoins</span><strong>{track.coins}</strong></div><div className="guvi-submissions"><span>Total submissions</span><strong>{track.submissions}</strong></div></div>
    </article>)}</div>
  </div>;
}

function GuviCodeKata() {
  const levels = [{ name: 'Easy', value: 11.4 }, { name: 'Medium', value: 19.25 }, { name: 'Hard', value: 1.1 }];
  return <div className="guvi-panel codekata-panel">
    <div className="guvi-intro"><div><span className="guvi-kicker guvi-kicker-brand"><img className="guvi-logo" src={assetUrl('/logos/guvi.svg')} alt="GUVI"/><span>GUVI · CODING PRACTICE</span></span><h3>CodeKata</h3><p>CodeKata is an interactive platform for programming practice. Offers 1500+ coding problems curated by top IT industry experts. Helps showcase your skills for job recruitment. Enhances your ability to crack coding interviews.</p></div>
      <div className="guvi-overview"><div className="guvi-overview-metric"><span>Solved</span><strong>12.5%</strong><i><b style={{ width: '12.5%' }}/></i></div><div className="guvi-overview-metric"><span>Attempted</span><strong>12.86%</strong><i><b style={{ width: '12.86%' }}/></i></div>
        <div className="guvi-difficulties">{levels.map(level => <div key={level.name}><span>{level.name}</span><strong>{level.value}%</strong><i><b className={level.name.toLowerCase()} style={{ width: `${level.value}%` }}/></i></div>)}</div>
      </div>
    </div>
  </div>;
}

function Metric({ label, value }) { return <div className="metric"><span>{label}</span><strong>{value}</strong></div>; }

function ProblemModal({ form, setForm, editing, onSave, onClose }) {
  const field = (name, value) => setForm((current) => ({ ...current, [name]: value }));
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><form className="problem-modal" onSubmit={onSave} aria-label={editing ? 'Edit problem' : 'Add problem'}><div className="modal-heading"><div><p className="eyebrow">DSA PRACTICE</p><h2>{editing ? 'Edit problem' : 'Add a problem'}</h2></div><button type="button" className="icon-action" onClick={onClose} aria-label="Close"><X size={19}/></button></div><label>Problem name<input required autoFocus value={form.name} onChange={(event) => field('name', event.target.value)} placeholder="For example, Two Sum"/></label><div className="modal-fields"><label>Topic<select value={form.topic} onChange={(event) => field('topic', event.target.value)}>{dsaTopics.map((item) => <option key={item}>{item}</option>)}</select></label><label>Difficulty<select value={form.difficulty} onChange={(event) => field('difficulty', event.target.value)}>{['Easy', 'Medium', 'Hard'].map((item) => <option key={item}>{item}</option>)}</select></label><label>Platform<select value={form.platform} onChange={(event) => field('platform', event.target.value)}>{dsaPlatforms.map((item) => <option key={item}>{item}</option>)}</select></label><label>Date solved<input type="date" value={form.date} onChange={(event) => field('date', event.target.value)}/></label><label>Time spent (minutes)<input type="number" min="0" value={form.minutes} onChange={(event) => field('minutes', event.target.value)}/></label><label>Problem link<input type="url" value={form.link} onChange={(event) => field('link', event.target.value)} placeholder="https://…"/></label></div><label>Notes and solution approach<textarea rows="3" value={form.notes} onChange={(event) => field('notes', event.target.value)} placeholder="Add notes about your approach"/></label><label className="form-checkbox"><input type="checkbox" checked={form.solved} onChange={(event) => field('solved', event.target.checked)}/> Mark as completed</label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">{editing ? 'Save changes' : 'Add problem'} <ArrowRight size={15}/></button></div></form></div>;
}

function GitHubActivity() {
  const [data, setData] = useState(null);
  const [state, setState] = useState('loading');
  const [showRepos, setShowRepos] = useState(false);
  useEffect(() => {
    let mounted = true;
    Promise.all([
      fetch('https://api.github.com/users/A-Thiyagarajan').then((response) => { if (!response.ok) throw new Error('Profile unavailable'); return response.json(); }),
      fetch('https://api.github.com/users/A-Thiyagarajan/repos?sort=updated&per_page=6').then((response) => { if (!response.ok) throw new Error('Repositories unavailable'); return response.json(); }),
    ]).then(([user, repos]) => { if (mounted) { setData({ user, repos: Array.isArray(repos) ? repos : [] }); setState('ready'); } }).catch(() => { if (mounted) setState('error'); });
    return () => { mounted = false; };
  }, []);
  return <section className="github-section"><div className="page-width"><SectionHeading eyebrow="GitHub activity" title="Open source and recent work." description="Public profile and repository details are loaded from GitHub. No contribution totals are estimated."/><div className="github-layout"><article className="github-profile"><Github size={24}/><p className="eyebrow">GITHUB PROFILE</p><h3>{data?.user?.name || 'A-Thiyagarajan'}</h3><p>{data?.user?.bio || 'AI and machine learning student at Saveetha Engineering College.'}</p>{data && <div className="github-stats"><span><strong>{data.user.public_repos}</strong> Public repositories</span><span><strong>{data.user.followers}</strong> Followers</span></div>}<a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={15}/></a>{state === 'error' && <p className="api-fallback">GitHub data is unavailable right now. Visit the profile directly.</p>}</article><article className={`repository-panel${showRepos ? ' mobile-repos-open' : ''}`}><div className="repository-heading"><h3>Recently updated repositories</h3><span>{state === 'loading' ? 'Loading from GitHub…' : state === 'error' ? 'Live data unavailable' : 'Public repository data'}</span><button className="mobile-repository-toggle" type="button" aria-expanded={showRepos} onClick={() => setShowRepos((visible) => !visible)}>{showRepos ? 'Hide repositories' : 'View repositories'}</button></div>{state === 'ready' && data.repos.map((repo) => <a className="repository-row" key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><span className="repository-icon"><Code2 size={16}/></span><span className="repository-name"><strong>{repo.name}</strong><small>{repo.description || 'Public GitHub repository'}</small></span><span className="repository-language">{repo.language || 'Repository'}</span><ArrowUpRight size={15}/></a>)}{state === 'loading' && <p className="api-message">Loading public repositories…</p>}{state === 'error' && <p className="api-message">The GitHub API could not be reached. Repository activity is not shown as a substitute.</p>}{state === 'ready' && !data.repos.length && <p className="api-message">No public repositories were returned by GitHub.</p>}</article></div></div></section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  function openEmailDraft(event) {
    event.preventDefault();
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
  }
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  return <section className="section-block page-width contact-section" id="contact"><SectionHeading eyebrow="Contact" title="Let’s connect." description="For opportunities, project conversations, or questions, feel free to get in touch."/><div className="contact-layout"><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}<ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn<ArrowUpRight size={14}/></a><div className="contact-note">The form opens a draft in your email application. The website does not send or store messages.</div></div><form className="contact-form" onSubmit={openEmailDraft}><div className="contact-form-grid"><label>Name<input required value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name"/></label><label>Email<input required type="email" value={form.email} onChange={(event) => update('email', event.target.value)} autoComplete="email"/></label></div><label>Subject<input required value={form.subject} onChange={(event) => update('subject', event.target.value)}/></label><label>Message<textarea required rows="4" value={form.message} onChange={(event) => update('message', event.target.value)}/></label><button className="button button-primary" type="submit">Open email draft <Send size={15}/></button></form></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="page-width footer-inner"><div className="footer-main"><div className="footer-brand-column"><a className="brand" href="#home" aria-label="Portfolio, back to top"><img className="brand-mark" src={assetUrl('/thiyagarajan.png')} alt=""/><span>Portfolio</span></a><p>AI &amp; Machine Learning Engineer<br/>building practical AI and full-stack applications.</p><span className="footer-location"><MapPin size={14}/> Chennai, Tamil Nadu, India</span></div><div className="footer-column"><h3>Explore</h3><nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#skills">Technical skills</a><a href="#projects">Projects</a><a href="#tracker">DSA Tracker</a><a href="#experience">Experience</a><a href="#education">Education</a><a href="#certificates">Certificates</a></nav></div><div className="footer-column"><h3>Connect</h3><div className="footer-socials"><a href={`mailto:${profile.email}`}><Mail size={15}/><span>Email</span><ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={15}/><span>GitHub</span><ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15}/><span>LinkedIn</span><ArrowUpRight size={13}/></a></div></div><div className="footer-contact-card"><span className="footer-kicker">LET’S CONNECT</span><h3>Have a project or opportunity?</h3><p>I’d be glad to hear what you’re working on.</p><a href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Thiyagarajan A. All rights reserved.</span><span>AI · Machine Learning · Software Development</span><a href="#home">Back to top <ArrowUpRight size={14}/></a></div></div></footer>;
}

function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><SkillStrip/><Skills/><About/><Projects/><Tracker/><Experience/><Education/><Achievement/><ResumeSection/><Certificates/><GitHubActivity/><Contact/></main><Footer/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
