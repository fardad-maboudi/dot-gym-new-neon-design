import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useInView, useMotionValue, useTransform } from "framer-motion";
import {
  Dumbbell, Flame, Flower2, ArrowLeft, ArrowDown, Menu, X, MapPin, Phone,
  Clock, Star, Check, ChevronDown, Users, Zap, HeartPulse, ShoppingBag,
  Search, Play, Quote, Sparkles, TrendingUp, ShieldCheck, BadgeCheck
} from "lucide-react";

function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/* ---------- DATA ---------- */
const IMG = {
  hero: "https://images.pexels.com/photos/5132092/pexels-photo-5132092.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=940",
  fitness: "https://images.pexels.com/photos/36990296/pexels-photo-36990296.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  strength: "https://images.pexels.com/photos/18898632/pexels-photo-18898632.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  yoga: "https://images.pexels.com/photos/4587339/pexels-photo-4587339.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  dumbbells: "https://images.pexels.com/photos/14289784/pexels-photo-14289784.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  gym1: "https://images.pexels.com/photos/40371849/pexels-photo-40371849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym2: "https://images.pexels.com/photos/20418606/pexels-photo-20418606.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym3: "https://images.pexels.com/photos/6739958/pexels-photo-6739958.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym4: "https://images.pexels.com/photos/40371840/pexels-photo-40371840.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  t1: "https://images.pexels.com/photos/29873105/pexels-photo-29873105.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  t2: "https://images.pexels.com/photos/41695160/pexels-photo-41695160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  t3: "https://images.pexels.com/photos/35040134/pexels-photo-35040134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  t4: "https://images.pexels.com/photos/7690851/pexels-photo-7690851.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  mirror: "https://images.pexels.com/photos/26776202/pexels-photo-26776202.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const } }),
};

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString("fa-IR")}{suffix}</span>;
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#c8ff00]/30 bg-[#c8ff00]/10 px-4 py-1.5 text-[13px] font-medium text-[#c8ff00]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00] animate-pulse-dot" />
      {children}
    </span>
  );
}

/* ---------- APP ---------- */
export default function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDay, setActiveDay] = useState("شنبه");
  const [testiIdx, setTestiIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [bmiH, setBmiH] = useState("165");
  const [bmiW, setBmiW] = useState("62");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // cursor dot
  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const cursorX = useSpring(cx, { stiffness: 500, damping: 40 });
  const cursorY = useSpring(cy, { stiffness: 500, damping: 40 });

  // hero parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const heroImgX = useTransform(mx, [-0.5, 0.5], [12, -12]);
  const heroImgY = useTransform(my, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onMove = (e: MouseEvent) => {
      cx.set(e.clientX);
      cy.set(e.clientY);
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMove);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, [cx, cy, mx, my]);

  useEffect(() => {
    const id = setInterval(() => setTestiIdx((p) => (p + 1) % 3), 5000);
    return () => clearInterval(id);
  }, []);

  const bmi = (() => {
    const h = parseFloat(bmiH) / 100;
    const w = parseFloat(bmiW);
    if (!h || !w) return null;
    const v = w / (h * h);
    let label = "", rec = "", color = "";
    if (v < 18.5) { label = "کم‌وزن"; rec = "برنامهٔ افزایش عضله و تغذیهٔ تقویتی"; color = "#fbbf24"; }
    else if (v < 25) { label = "در محدودهٔ سالم"; rec = "حفظ فرم با تمرین قدرتی + فیتنس"; color = "#c8ff00"; }
    else if (v < 30) { label = "اضافه‌وزن"; rec = "چربی‌سوزی HIIT + اصلاح تغذیه"; color = "#fb923c"; }
    else { label = "چاقی"; rec = "برنامهٔ کاهش وزن تحت نظر مربی"; color = "#f87171"; }
    return { v: v.toFixed(1), label, rec, color };
  })();

  const schedule: Record<string, { time: string; title: string; coach: string; level: string; spots: number }[]> = {
    "شنبه": [
      { time: "۰۸:۰۰", title: "فیتنس و تناسب", coach: "نگار کریمی", level: "همه سطوح", spots: 6 },
      { time: "۱۰:۰۰", title: "تمرین قدرتی", coach: "سارا محمدی", level: "متوسط", spots: 3 },
      { time: "۱۷:۰۰", title: "یوگا و کشش", coach: "مریم احمدی", level: "همه سطوح", spots: 8 },
      { time: "۱۹:۰۰", title: "HIIT چربی‌سوزی", coach: "نگار کریمی", level: "پیشرفته", spots: 4 },
    ],
    "یکشنبه": [
      { time: "۰۸:۰۰", title: "یوگا صبحگاهی", coach: "مریم احمدی", level: "همه سطوح", spots: 10 },
      { time: "۱۰:۳۰", title: "تمرین قدرتی", coach: "سارا محمدی", level: "مبتدی", spots: 5 },
      { time: "۱۷:۳۰", title: "فیتنس و تناسب", coach: "زهرا رضایی", level: "همه سطوح", spots: 7 },
      { time: "۱۹:۳۰", title: "پیلاتس", coach: "مریم احمدی", level: "متوسط", spots: 2 },
    ],
    "دوشنبه": [
      { time: "۰۹:۰۰", title: "تمرین قدرتی", coach: "سارا محمدی", level: "پیشرفته", spots: 4 },
      { time: "۱۱:۰۰", title: "کشش و ریکاوری", coach: "زهرا رضایی", level: "همه سطوح", spots: 9 },
      { time: "۱۸:۰۰", title: "فیتنس و تناسب", coach: "نگار کریمی", level: "همه سطوح", spots: 6 },
    ],
    "سه‌شنبه": [
      { time: "۰۸:۰۰", title: "HIIT چربی‌سوزی", coach: "نگار کریمی", level: "پیشرفته", spots: 5 },
      { time: "۱۰:۰۰", title: "یوگا و کشش", coach: "مریم احمدی", level: "همه سطوح", spots: 8 },
      { time: "۱۷:۰۰", title: "تمرین قدرتی", coach: "سارا محمدی", level: "متوسط", spots: 3 },
      { time: "۱۹:۰۰", title: "فیتنس و تناسب", coach: "زهرا رضایی", level: "همه سطوح", spots: 7 },
    ],
    "چهارشنبه": [
      { time: "۰۹:۳۰", title: "پیلاتس", coach: "مریم احمدی", level: "متوسط", spots: 6 },
      { time: "۱۱:۰۰", title: "تمرین قدرتی", coach: "سارا محمدی", level: "مبتدی", spots: 5 },
      { time: "۱۸:۰۰", title: "یوگا و کشش", coach: "مریم احمدی", level: "همه سطوح", spots: 10 },
    ],
    "پنجشنبه": [
      { time: "۰۸:۰۰", title: "فیتنس و تناسب", coach: "نگار کریمی", level: "همه سطوح", spots: 8 },
      { time: "۱۰:۰۰", title: "تمرین قدرتی", coach: "سارا محمدی", level: "همه سطوح", spots: 4 },
      { time: "۱۷:۰۰", title: "HIIT چربی‌سوزی", coach: "نگار کریمی", level: "پیشرفته", spots: 3 },
    ],
  };

  const testimonials = [
    { name: "الهه محمدی", role: "عضو دات — ۸ ماه", text: "از وقتی اومدم دات، حس قدرت و اعتمادبه‌نفسم کاملاً عوض شده. مربی‌ها فوق‌العاده‌ان و فضا انقدر امن و انرژی‌بخشه که هر جلسه منتظرش می‌مونم.", stars: 5 },
    { name: "سارا کریمی", role: "عضو دات — ۱ سال", text: "برنامهٔ قدرتی دات نتیجه‌ش رو توی ۳ ماه دیدم. بدون قضاوت، با حمایت کامل. اینجا فقط ورزش نمی‌کنی، به خودت باور پیدا می‌کنی.", stars: 5 },
    { name: "مریم رضایی", role: "عضو دات — ۶ ماه", text: "کلاس‌های یوگا و کشش دات بهترین بخش روزمه. بدنم منعطف‌تر شده، استرسم کمتر و انرژی‌م برای کار روزانه دو برابر شده.", stars: 5 },
  ];

  const faqs = [
    { q: "آیا دات فقط برای بانوان است؟", a: "بله، دات یک باشگاه کاملاً زنانه است. تمام مربی‌ها، فضا و برنامه‌ها به‌صورت تخصصی برای بانوان طراحی شده تا با خیال راحت و بدون استرس تمرین کنید." },
    { q: "برای شروع به چه چیزی نیاز دارم؟", a: "فقط یک لباس ورزشی راحت و کفش مناسب. جلسهٔ اول ارزیابی رایگان دارید تا مربی بر اساس هدف و سطح شما برنامهٔ شخصی‌تان را تنظیم کند." },
    { q: "آیا برنامهٔ غذایی هم ارائه می‌شود؟", a: "در پلن‌های حرفه‌ای و VIP، برنامهٔ غذایی شخصی‌سازی‌شده توسط متخصص تغذیه به همراه پیگیری هفتگی ارائه می‌شود." },
    { q: "ساعات کاری باشگاه چیست؟", a: "هر روز هفته از ساعت ۶ صبح تا ۱۰ شب باز هستیم. کلاس‌های گروهی طبق جدول هفتگی برگزار می‌شود و تمرین آزاد در تمام ساعات امکان‌پذیر است." },
  ];

  const navLinks = [
    { label: "خانه", href: "#home" },
    { label: "مسیرها", href: "#paths" },
    { label: "درباره دات", href: "#about" },
    { label: "برنامه کلاس‌ها", href: "#schedule" },
    { label: "مربیان", href: "#trainers" },
    { label: "تعرفه‌ها", href: "#pricing" },
  ];

  return (
    <div className="relative min-h-screen bg-[#0b0b0d] text-[#f5f5f0] antialiased selection:bg-[#c8ff00] selection:text-black">
      {/* scroll progress */}
      <motion.div style={{ scaleX: progress }} className="fixed top-0 right-0 left-0 h-[3px] bg-[#c8ff00] origin-right z-[80]" />

      {/* cursor dot */}
      <motion.div style={{ x: cursorX, y: cursorY }} className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:block">
        <div className="h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8ff00] mix-blend-difference" />
      </motion.div>

      {/* preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0, y: -30 }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0b0d]">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3">
              <span className="font-display text-6xl tracking-wide text-white">DOT</span>
              <span className="h-4 w-4 rounded-full bg-[#c8ff00] animate-pulse-dot" />
            </motion.div>
            <p className="mt-3 text-sm text-white/50">باشگاه بانوان دات</p>
            <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div initial={{ x: "100%" }} animate={{ x: "-100%" }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }} className="h-full w-1/2 bg-[#c8ff00]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR */}
      <header className={`fixed top-0 right-0 left-0 z-[70] transition-all duration-500 ${scrolled ? "bg-[#0b0b0d]/85 backdrop-blur-xl border-b border-white/10 py-3" : "bg-transparent py-5"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="font-display text-[34px] leading-none text-[#c8ff00]">DOT</span>
            <span className="hidden sm:block leading-tight">
              <span className="block text-[13px] font-bold">دات</span>
              <span className="block text-[10px] tracking-[0.2em] text-white/50">باشگاه بانوان</span>
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#c8ff00] animate-pulse-dot" />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l, i) => (
              <a key={l.href} href={l.href} className={`relative text-[15px] font-medium transition hover:text-[#c8ff00] ${i === 0 ? "text-[#c8ff00]" : "text-white/80"}`}>
                {l.label}
                {i === 0 && <span className="absolute -bottom-2 right-0 left-0 h-[2px] bg-[#c8ff00] rounded-full" />}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 hover:border-[#c8ff00] hover:text-[#c8ff00] transition" aria-label="جستجو"><Search className="h-[18px] w-[18px]" /></button>
            <button className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 hover:border-[#c8ff00] hover:text-[#c8ff00] transition" aria-label="سبد خرید"><ShoppingBag className="h-[18px] w-[18px]" /></button>
            <button onClick={() => setModalOpen(true)} className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-6 py-2.5 text-[15px] font-bold text-black transition hover:bg-white hover:scale-[1.03] active:scale-95">
              ثبت‌نام کن
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-white/15" aria-label="منو">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden bg-[#0b0b0d]/95 backdrop-blur-xl border-t border-white/10">
              <div className="flex flex-col gap-1 px-5 py-4">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-[15px] font-medium text-white/85 hover:bg-white/5 hover:text-[#c8ff00]">{l.label}</a>
                ))}
                <button onClick={() => { setMenuOpen(false); setModalOpen(true); }} className="mt-2 rounded-full bg-[#c8ff00] px-6 py-3 font-bold text-black">ثبت‌نام کن</button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section id="home" className="noise relative overflow-hidden pt-[110px] lg:pt-[130px]">
        {/* glow blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-[#c8ff00]/10 blur-[130px]" />
        <div className="pointer-events-none absolute top-40 right-[-120px] h-[380px] w-[380px] rounded-full bg-[#c8ff00]/[0.07] blur-[110px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-[260px] w-[260px] rounded-full bg-white/[0.04] blur-[90px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:pb-24">
          {/* text */}
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
              <SectionTag>باشگاه بانوان • قدرت، تعادل، اعتمادبه‌نفس</SectionTag>
            </motion.div>

            <h1 className="mt-6 text-[42px] leading-[1.08] font-black sm:text-6xl lg:text-[68px] xl:text-[76px]">
              <motion.span variants={fadeUp} initial="hidden" animate="show" custom={1} className="block">دات —</motion.span>
              <motion.span variants={fadeUp} initial="hidden" animate="show" custom={2} className="block text-[#c8ff00]">حرکت به سوی</motion.span>
              <motion.span variants={fadeUp} initial="hidden" animate="show" custom={3} className="block text-[#c8ff00]">بهترین نسخهٔ</motion.span>
              <motion.span variants={fadeUp} initial="hidden" animate="show" custom={4} className="block">خودت</motion.span>
            </h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={5} className="mt-6 max-w-md text-lg leading-8 text-white/65">
              فیتنس مدرن. نتایج واقعی. فضایی زنانه و حرفه‌ای که در آن هر روز قوی‌تر، سالم‌تر و درخشان‌تر می‌شوی.
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={6} className="mt-8 flex flex-wrap items-center gap-4">
              <button onClick={() => setModalOpen(true)} className="group inline-flex items-center gap-3 rounded-full bg-[#c8ff00] px-8 py-4 text-base font-bold text-black shadow-[0_10px_40px_rgba(200,255,0,0.35)] transition hover:bg-white hover:scale-[1.03] active:scale-95">
                ثبت‌نام کن
                <span className="grid h-7 w-7 place-items-center rounded-full bg-black text-[#c8ff00] transition group-hover:-translate-x-1"><ArrowLeft className="h-4 w-4" /></span>
              </button>
              <a href="#schedule" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-base font-semibold text-white transition hover:border-[#c8ff00] hover:text-[#c8ff00]">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10"><Play className="h-4 w-4 fill-current" /></span>
                مشاهده کلاس‌ها
              </a>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={7} className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-3 space-x-reverse">
                {[IMG.t1, IMG.t2, IMG.t3, IMG.t4].map((s, i) => (
                  <img key={i} src={s} alt="عضو دات" className="h-11 w-11 rounded-full border-2 border-[#0b0b0d] object-cover" />
                ))}
                <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#0b0b0d] bg-[#c8ff00] text-xs font-black text-black">+۱k</span>
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#c8ff00]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  <span className="mr-1 text-sm font-bold text-white">۴.۹</span>
                </div>
                <p className="mt-0.5 text-[13px] text-white/55">از بیش از ۱۰۰۰ عضو راضی دات</p>
              </div>
            </motion.div>
          </div>

          {/* image */}
          <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="relative">
            <div className="absolute -inset-3 rounded-[36px] border border-[#c8ff00]/20 rotate-2" />
            <motion.div style={{ x: heroImgX, y: heroImgY }} className="relative overflow-hidden rounded-[32px]">
              <img src={IMG.hero} alt="زن در حال تمرین با دمبل در باشگاه دات" className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* neon lines like reference */}
              <div className="absolute top-8 left-8 h-1.5 w-28 rounded-full bg-[#c8ff00] shadow-[0_0_24px_#c8ff00]" />
              <div className="absolute top-14 left-16 h-1 w-16 rounded-full bg-[#c8ff00]/70 shadow-[0_0_18px_#c8ff00]" />
              <div className="absolute bottom-6 right-6 left-6 flex items-end justify-between">
                <div>
                  <p className="text-sm text-white/70">تمرین امروز</p>
                  <p className="text-xl font-black">قدرت + فرم‌دهی</p>
                </div>
                <span className="glass rounded-full px-4 py-2 text-sm font-bold text-[#c8ff00]">۶۰ دقیقه</span>
              </div>
            </motion.div>

            {/* floating cards */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 0.7 }} className="animate-float-slow absolute -right-3 top-10 sm:-right-6 glass rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#c8ff00] text-black"><Flame className="h-5 w-5" /></span>
                <div>
                  <p className="text-lg font-black leading-none">۴۵۰ <span className="text-xs font-medium text-white/60">کالری</span></p>
                  <p className="mt-1 text-xs text-white/55">میانگین هر جلسه</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.7 }} className="absolute -left-3 bottom-24 sm:-left-6 glass rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-black"><HeartPulse className="h-5 w-5" /></span>
                <div>
                  <p className="text-lg font-black leading-none">۱۰۰٪</p>
                  <p className="mt-1 text-xs text-white/55">انرژی و انگیزه</p>
                </div>
              </div>
            </motion.div>

            <div className="animate-spin-slow absolute -bottom-6 right-8 hidden sm:grid h-24 w-24 place-items-center rounded-full bg-[#c8ff00] text-black shadow-[0_10px_40px_rgba(200,255,0,0.4)]">
              <div className="text-center leading-none">
                <Dumbbell className="mx-auto h-6 w-6" />
                <p className="mt-1 font-display text-sm tracking-widest">DOT</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* marquee */}
        <div className="relative border-y border-white/10 bg-[#111113] py-4 overflow-hidden" dir="ltr">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex items-center gap-8">
                {["قدرت", "تعادل", "انرژی", "اعتمادبه‌نفس", "انعطاف", "سلامت", "زیبایی", "پایداری"].map((w) => (
                  <span key={w} className="flex items-center gap-8 text-lg font-black tracking-wide text-white/85">
                    {w}
                    <span className="h-2 w-2 rounded-full bg-[#c8ff00]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTIONS */}
      <section id="paths" className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag>مسیرهای ما</SectionTag>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">مسیرت را <span className="text-[#c8ff00]">انتخاب کن</span></h2>
            <p className="mt-3 max-w-lg text-white/60 leading-7">سه مسیر تخصصی، یک هدف: بهترین نسخهٔ تو. هر مسیر با مربی حرفه‌ای و برنامهٔ شخصی همراه است.</p>
          </div>
          <a href="#schedule" className="group inline-flex items-center gap-2 text-sm font-bold text-[#c8ff00]">
            همهٔ کلاس‌ها
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[#c8ff00]/40 transition group-hover:bg-[#c8ff00] group-hover:text-black"><ArrowLeft className="h-4 w-4" /></span>
          </a>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { title: "فیتنس و تناسب اندام", desc: "چربی‌سوزی، فرم‌دهی بدن و انرژی روزانه با تمرینات پرانرژی و ریتمیک.", img: IMG.fitness, icon: Flame, time: "۴۵ دقیقه", level: "همه سطوح" },
            { title: "تمرینات قدرتی", desc: "ساخت عضله، افزایش قدرت و فرم صحیح با وزنه‌های حرفه‌ای و مربی اختصاصی.", img: IMG.strength, icon: Dumbbell, time: "۶۰ دقیقه", level: "مبتدی تا پیشرفته" },
            { title: "یوگا و کشش", desc: "انعطاف، تنفس عمیق و آرامش ذهن؛ تعادل کامل بین بدن و روح.", img: IMG.yoga, icon: Flower2, time: "۵۰ دقیقه", level: "همه سطوح" },
          ].map((c, i) => (
            <motion.article key={c.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} custom={i} className="card-hover-img group relative overflow-hidden rounded-[28px] bg-[#17171a]">
              <div className="relative h-[380px] overflow-hidden">
                <img src={c.img} alt={c.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute top-5 right-5 glass rounded-full px-3.5 py-1.5 text-xs font-bold text-[#c8ff00]">{c.time}</span>
                <span className="absolute top-5 left-5 grid h-11 w-11 place-items-center rounded-full bg-[#c8ff00] text-black"><c.icon className="h-5 w-5" /></span>
                <div className="absolute right-5 left-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-[22px] font-black leading-7">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-white/70">{c.desc}</p>
                    <p className="mt-2 text-xs font-semibold text-[#c8ff00]">{c.level}</p>
                  </div>
                  <button onClick={() => setModalOpen(true)} aria-label="ثبت‌نام در کلاس" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#c8ff00] text-black shadow-[0_8px_30px_rgba(200,255,0,0.4)] transition group-hover:scale-110 group-hover:rotate-[-8deg]">
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.dumbbells} alt="دمبل‌های باشگاه دات" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0b0b0d] via-[#0b0b0d]/80 to-[#0b0b0d]/40" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <SectionTag>دربارهٔ دات</SectionTag>
            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">ما باشگاه بانوان <span className="text-[#c8ff00]">نسل جدید</span> هستیم</h2>
            <p className="mt-5 max-w-lg text-lg leading-9 text-white/70">
              اینجا حمایت، انگیزه و رویکرد حرفه‌ای پیدا می‌کنی. دات جایی است که زنان با هر سطحی، با خیال راحت تمرین می‌کنند و به اهدافشان می‌رسند.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, t: "فضای امن و زنانه", d: "محیطی خصوصی و راحت، مخصوص بانوان" },
                { icon: BadgeCheck, t: "مربیان متخصص", d: "تیم حرفه‌ای با مدارک بین‌المللی" },
                { icon: TrendingUp, t: "برنامهٔ شخصی", d: "طراحی تمرین و تغذیه بر اساس هدف تو" },
                { icon: Sparkles, t: "تجهیزات مدرن", d: "جدیدترین دستگاه‌ها و فضای تمرین روشن" },
              ].map((f) => (
                <div key={f.t} className="glass rounded-2xl p-5 transition hover:border-[#c8ff00]/40 hover:-translate-y-1 duration-300">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#c8ff00]/15 text-[#c8ff00]"><f.icon className="h-5 w-5" /></span>
                  <h3 className="mt-3 font-black">{f.t}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">{f.d}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setModalOpen(true)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-7 py-3.5 font-bold text-black transition hover:bg-white hover:scale-[1.03]">
              بیشتر بدان
              <ArrowLeft className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} custom={1} className="relative hidden lg:block">
            <div className="overflow-hidden rounded-[32px]">
              <img src={IMG.mirror} alt="زن در حال انتخاب دمبل" className="h-full min-h-[520px] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-3xl bg-[#c8ff00] p-6 text-black shadow-2xl">
              <p className="font-display text-4xl">7/7</p>
              <p className="mt-1 text-sm font-bold">هر روز باز هستیم</p>
              <p className="text-xs text-black/60">۶ صبح تا ۱۰ شب</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/10 bg-[#111113]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-x-reverse divide-white/10 lg:grid-cols-4">
          {[
            { n: 1000, s: "+", label: "عضو راضی", sub: "در خانوادهٔ دات" },
            { n: 15, s: "", label: "مربی حرفه‌ای", sub: "تیم متخصص بانوان" },
            { n: 7, s: "/7", label: "هر روز باز", sub: "بدون تعطیلی" },
            { n: 100, s: "%", label: "نتیجه و رضایت", sub: "تعهد ما به تو" },
          ].map((st, i) => (
            <motion.div key={st.label} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="px-6 py-10 text-center lg:py-12">
              <p className="font-display text-5xl text-[#c8ff00] lg:text-6xl"><Counter to={st.n} suffix={st.s} /></p>
              <p className="mt-2 font-bold">{st.label}</p>
              <p className="mt-0.5 text-sm text-white/50">{st.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ATMOSPHERE */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionTag>گالری</SectionTag>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">فضای <span className="text-[#c8ff00]">باشگاه</span></h2>
          </div>
          <a href="https://www.instagram.com/dot__gym/?hl=en" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#c8ff00] hover:text-[#c8ff00]">
            <Instagram className="h-4 w-4" />
            @dot__gym در اینستاگرام
          </a>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: IMG.gym1, t: "سالن اصلی تمرین" },
            { img: IMG.gym2, t: "بخش هوازی و تردمیل" },
            { img: IMG.gym3, t: "فضای تمرین آزاد" },
            { img: IMG.gym4, t: "دستگاه‌های مدرن" },
          ].map((g, i) => (
            <motion.figure key={g.t} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} custom={i} className="card-hover-img group relative overflow-hidden rounded-[24px]">
              <img src={g.img} alt={g.t} className="h-[300px] w-full object-cover lg:h-[340px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <figcaption className="absolute right-5 bottom-5 left-5 flex items-center justify-between">
                <span className="font-bold">{g.t}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#c8ff00] text-black opacity-0 transition group-hover:opacity-100"><ArrowLeft className="h-4 w-4" /></span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* SCHEDULE */}
      <section id="schedule" className="border-y border-white/10 bg-[#111113] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="text-center">
            <SectionTag>برنامهٔ هفتگی</SectionTag>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">کلاس‌های <span className="text-[#c8ff00]">دات</span></h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60 leading-7">روز موردنظرت را انتخاب کن و جای خودت را در کلاس رزرو کن. ظرفیت هر کلاس محدود است.</p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="mt-10 flex flex-wrap justify-center gap-2.5">
            {Object.keys(schedule).map((d) => (
              <button key={d} onClick={() => setActiveDay(d)} className={`relative rounded-full px-6 py-3 text-[15px] font-bold transition ${activeDay === d ? "text-black" : "border border-white/15 text-white/75 hover:border-[#c8ff00]/50 hover:text-white"}`}>
                {activeDay === d && <motion.span layoutId="day-pill" className="absolute inset-0 rounded-full bg-[#c8ff00]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{d}</span>
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={activeDay} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="mt-8 grid gap-4 md:grid-cols-2">
              {schedule[activeDay].map((c, i) => (
                <motion.div key={c.title + c.time} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="group flex items-center gap-5 rounded-3xl border border-white/10 bg-[#17171a] p-5 transition hover:border-[#c8ff00]/40">
                  <div className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-2xl bg-[#c8ff00]/12 text-center">
                    <div>
                      <Clock className="mx-auto h-4 w-4 text-[#c8ff00]" />
                      <p className="mt-1 text-sm font-black text-[#c8ff00]">{c.time}</p>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-black">{c.title}</h3>
                    <p className="mt-1 text-sm text-white/55">مربی: {c.coach} • {c.level}</p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-[#c8ff00]" style={{ width: `${100 - c.spots * 8}%` }} />
                      </div>
                      <span className="text-xs text-white/50">{c.spots} جای خالی</span>
                    </div>
                  </div>
                  <button onClick={() => setModalOpen(true)} className="shrink-0 rounded-full bg-[#c8ff00] px-5 py-2.5 text-sm font-bold text-black transition hover:bg-white active:scale-95">رزرو</button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* TRAINERS */}
      <section id="trainers" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionTag>تیم دات</SectionTag>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">مربیان <span className="text-[#c8ff00]">تو</span></h2>
            <p className="mt-3 max-w-lg text-white/60 leading-7">زنانی که هر روز کنار تو هستند تا قوی‌تر شوی؛ با تجربه، انرژی و حمایت بی‌قیدوشرط.</p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: IMG.t1, name: "سارا محمدی", role: "مربی تمرینات قدرتی", exp: "۸ سال تجربه" },
            { img: IMG.t2, name: "نگار کریمی", role: "مربی فیتنس و HIIT", exp: "۶ سال تجربه" },
            { img: IMG.t3, name: "مریم احمدی", role: "مربی یوگا و پیلاتس", exp: "۷ سال تجربه" },
            { img: IMG.t4, name: "زهرا رضایی", role: "مربی اصلاحی و کشش", exp: "۵ سال تجربه" },
          ].map((t, i) => (
            <motion.article key={t.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} custom={i} className="card-hover-img group overflow-hidden rounded-[26px] bg-[#17171a]">
              <div className="relative h-[320px] overflow-hidden">
                <img src={t.img} alt={t.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 rounded-full bg-[#c8ff00] px-3 py-1 text-[11px] font-black text-black">{t.exp}</span>
                <div className="absolute right-5 bottom-5 left-5">
                  <h3 className="text-xl font-black">{t.name}</h3>
                  <p className="mt-0.5 text-sm text-[#c8ff00]">{t.role}</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-5">
                <span className="flex items-center gap-1.5 text-sm text-white/60"><Users className="h-4 w-4 text-[#c8ff00]" /> +۲۰۰ شاگرد</span>
                <button onClick={() => setModalOpen(true)} className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold transition hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-black">رزرو جلسه</button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PRICING + BMI */}
      <section id="pricing" className="border-y border-white/10 bg-[#111113] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="text-center">
            <SectionTag>تعرفه‌ها</SectionTag>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">پلن <span className="text-[#c8ff00]">عضویت</span> تو</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60 leading-7">بدون هزینهٔ پنهان، با امکان لغو در هر زمان. جلسهٔ اول ارزیابی رایگان است.</p>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { name: "پایه", price: "۸۹۰", unit: "هزار تومان / ماه", features: ["دسترسی نامحدود به سالن", "۲ کلاس گروهی در هفته", "ارزیابی اولیه بدن", "کمد و رختکن اختصاصی"], hot: false },
              { name: "حرفه‌ای", price: "۱,۴۹۰", unit: "هزار تومان / ماه", features: ["همهٔ امکانات پلن پایه", "کلاس‌های گروهی نامحدود", "برنامهٔ تمرینی شخصی", "برنامهٔ غذایی پایه", "پیگیری هفتگی مربی"], hot: true },
              { name: "VIP دات", price: "۲,۴۹۰", unit: "هزار تومان / ماه", features: ["همهٔ امکانات حرفه‌ای", "جلسهٔ خصوصی با مربی", "برنامهٔ غذایی تخصصی", "ماساژ و ریکاوری", "اولویت در رزرو کلاس‌ها"], hot: false },
            ].map((p, i) => (
              <motion.div key={p.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} custom={i} className={`relative rounded-[28px] p-8 ${p.hot ? "bg-[#c8ff00] text-black shadow-[0_20px_60px_rgba(200,255,0,0.25)] lg:-translate-y-4" : "border border-white/10 bg-[#17171a]"}`}>
                {p.hot && <span className="absolute -top-3.5 right-8 rounded-full bg-black px-4 py-1.5 text-xs font-black text-[#c8ff00]">محبوب‌ترین</span>}
                <h3 className="text-xl font-black">{p.name}</h3>
                <p className={`mt-4 flex items-end gap-2 ${p.hot ? "text-black/60" : "text-white/50"}`}>
                  <span className="font-display text-5xl leading-none">{p.price}</span>
                  <span className="pb-1 text-sm font-semibold">{p.unit}</span>
                </p>
                <ul className="mt-7 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[15px] font-medium">
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${p.hot ? "bg-black text-[#c8ff00]" : "bg-[#c8ff00]/15 text-[#c8ff00]"}`}><Check className="h-3.5 w-3.5" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => setModalOpen(true)} className={`mt-8 w-full rounded-full py-3.5 font-bold transition active:scale-95 ${p.hot ? "bg-black text-white hover:bg-[#1a1a1a]" : "bg-[#c8ff00] text-black hover:bg-white"}`}>شروع کن</button>
              </motion.div>
            ))}
          </div>

          {/* BMI calculator */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="mt-14 grid gap-8 rounded-[32px] border border-white/10 bg-[#17171a] p-8 lg:grid-cols-2 lg:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#c8ff00]/12 px-4 py-1.5 text-sm font-bold text-[#c8ff00]"><Zap className="h-4 w-4" /> ابزار رایگان دات</span>
              <h3 className="mt-4 text-3xl font-black">شاخص تودهٔ بدنی‌ات را بدان</h3>
              <p className="mt-2 leading-7 text-white/60">قد و وزنت را وارد کن تا بگوییم کدام مسیر دات برای شروع بهترین است.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-white/70">قد (سانتی‌متر)</span>
                  <input value={bmiH} onChange={(e) => setBmiH(e.target.value.replace(/[^\d]/g, ""))} inputMode="numeric" className="mt-2 w-full rounded-2xl border border-white/12 bg-black/40 px-5 py-3.5 text-lg font-bold focus:border-[#c8ff00]" placeholder="۱۶۵" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-white/70">وزن (کیلوگرم)</span>
                  <input value={bmiW} onChange={(e) => setBmiW(e.target.value.replace(/[^\d]/g, ""))} inputMode="numeric" className="mt-2 w-full rounded-2xl border border-white/12 bg-black/40 px-5 py-3.5 text-lg font-bold focus:border-[#c8ff00]" placeholder="۶۲" />
                </label>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-3xl bg-black/40 p-8 text-center">
              {bmi ? (
                <>
                  <p className="text-sm text-white/55">شاخص تودهٔ بدنی تو</p>
                  <p className="mt-2 font-display text-7xl" style={{ color: bmi.color }}>{bmi.v}</p>
                  <p className="mt-2 text-lg font-black">{bmi.label}</p>
                  <p className="mx-auto mt-3 max-w-sm leading-7 text-white/60">پیشنهاد دات: <span className="font-bold text-[#c8ff00]">{bmi.rec}</span></p>
                  <button onClick={() => setModalOpen(true)} className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-7 py-3 font-bold text-black transition hover:bg-white">
                    مشاورهٔ رایگان بگیر
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <p className="text-white/50">مقادیر معتبر وارد کن</p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8 lg:py-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="text-center">
          <SectionTag>حرف‌های اعضا</SectionTag>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">آن‌ها که به <span className="text-[#c8ff00]">دات</span> آمدند</h2>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="relative mt-12 rounded-[32px] border border-white/10 bg-[#17171a] p-8 lg:p-12">
          <Quote className="absolute top-8 left-8 h-12 w-12 text-[#c8ff00]/20" />
          <AnimatePresence mode="wait">
            <motion.div key={testiIdx} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="text-center">
              <div className="flex justify-center gap-1 text-[#c8ff00]">
                {[...Array(testimonials[testiIdx].stars)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
              </div>
              <p className="mx-auto mt-6 max-w-2xl text-xl leading-10 font-medium sm:text-2xl sm:leading-[2.2]">«{testimonials[testiIdx].text}»</p>
              <p className="mt-7 font-black">{testimonials[testiIdx].name}</p>
              <p className="mt-1 text-sm text-white/50">{testimonials[testiIdx].role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestiIdx(i)} aria-label={`نظر ${i + 1}`} className={`h-2.5 rounded-full transition-all ${i === testiIdx ? "w-10 bg-[#c8ff00]" : "w-2.5 bg-white/20 hover:bg-white/40"}`} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-20 lg:px-8 lg:pb-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="text-center">
          <SectionTag>سوالات پرتکرار</SectionTag>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">هر سوالی داری، <span className="text-[#c8ff00]">اینجاست</span></h2>
        </motion.div>
        <div className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <motion.div key={f.q} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className={`overflow-hidden rounded-3xl border transition ${openFaq === i ? "border-[#c8ff00]/40 bg-[#17171a]" : "border-white/10 bg-[#17171a]/60"}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right">
                <span className="font-bold">{f.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${openFaq === i ? "bg-[#c8ff00] text-black rotate-180" : "bg-white/8 text-white"}`}><ChevronDown className="h-4 w-4" /></span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                    <p className="px-6 pb-6 leading-8 text-white/65">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="relative overflow-hidden rounded-[36px] bg-[#c8ff00] p-8 text-black lg:p-14">
          <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/25 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-1.5 text-sm font-bold text-[#c8ff00]"><Instagram className="h-4 w-4" /> اینستاگرام دات</span>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">روزانه با ما تمرین کن،<br />حتی از راه دور</h2>
              <p className="mt-3 max-w-lg text-lg font-medium text-black/70 leading-8">ویدیوهای تمرینی، چالش‌های هفتگی و انگیزهٔ روزانه در پیج اینستاگرام دات. به خانوادهٔ ۱۰ هزار نفری ما بپیوند.</p>
              <p className="mt-4 font-display text-2xl tracking-wide" dir="ltr">@dot__gym</p>
            </div>
            <a href="https://www.instagram.com/dot__gym/?hl=en" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-black px-9 py-5 text-lg font-black text-white shadow-2xl transition hover:scale-[1.04] active:scale-95">
              دنبال کردن در اینستاگرام
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#c8ff00] text-black transition group-hover:-translate-x-1"><ArrowLeft className="h-5 w-5" /></span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0e0e10]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-display text-5xl text-[#c8ff00]">DOT</span>
                <span className="h-3 w-3 rounded-full bg-[#c8ff00] animate-pulse-dot" />
              </div>
              <p className="mt-2 text-sm tracking-[0.25em] text-white/50">باشگاه بانوان دات</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#c8ff00]" /> تهران، خیابان ولیعصر، پلاک ۱۲</span>
                <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#c8ff00]" /> <span dir="ltr">021 - 9100 2024</span></span>
                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#c8ff00]" /> هر روز ۶ صبح تا ۱۰ شب</span>
              </div>
            </div>
            <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-medium text-white/75">
              {navLinks.map((l) => <a key={l.href} href={l.href} className="transition hover:text-[#c8ff00]">{l.label}</a>)}
            </nav>
            <button onClick={() => setModalOpen(true)} className="group rounded-[28px] bg-[#c8ff00] px-8 py-5 text-center text-black shadow-[0_12px_40px_rgba(200,255,0,0.3)] transition hover:bg-white hover:scale-[1.03]">
              <span className="block text-sm font-semibold">روی لینک کلیک کن</span>
              <span className="mt-0.5 flex items-center justify-center gap-2 text-2xl font-black">شروع کن <ArrowDown className="h-6 w-6 transition group-hover:translate-y-1" /></span>
            </button>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm text-white/45 sm:flex-row">
            <p>© ۱۴۰۴ باشگاه بانوان دات — تمامی حقوق محفوظ است.</p>
            <a href="https://www.instagram.com/dot__gym/?hl=en" target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-[#c8ff00]"><Instagram className="h-4 w-4" /> @dot__gym</a>
          </div>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setModalOpen(false)}>
            <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.96 }} transition={{ type: "spring", stiffness: 300, damping: 28 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-md overflow-hidden rounded-[28px] bg-[#17171a] shadow-2xl">
              <div className="relative bg-[#c8ff00] p-7 text-black">
                <button onClick={() => setModalOpen(false)} className="absolute top-5 left-5 grid h-9 w-9 place-items-center rounded-full bg-black/10 transition hover:bg-black hover:text-[#c8ff00]" aria-label="بستن"><X className="h-4 w-4" /></button>
                <span className="font-display text-3xl">DOT</span>
                <h3 className="mt-2 text-2xl font-black">جلسهٔ اول رایگان</h3>
                <p className="mt-1 text-sm font-medium text-black/65">ارزیابی بدن + مشاورهٔ هدف + یک جلسهٔ تمرینی</p>
              </div>
              {formSent ? (
                <div className="p-8 text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#c8ff00] text-black"><Check className="h-10 w-10" /></motion.span>
                  <h4 className="mt-5 text-2xl font-black">ثبت شد!</h4>
                  <p className="mt-2 leading-7 text-white/60">به‌زودی با تو تماس می‌گیریم تا زمان جلسهٔ اولت را هماهنگ کنیم. به خانوادهٔ دات خوش آمدی.</p>
                  <button onClick={() => { setModalOpen(false); setFormSent(false); }} className="mt-6 w-full rounded-full bg-[#c8ff00] py-3.5 font-bold text-black transition hover:bg-white">عالیه</button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-4 p-7">
                  <label className="block">
                    <span className="text-sm font-semibold text-white/70">نام و نام خانوادگی</span>
                    <input required placeholder="مثلاً سارا محمدی" className="mt-2 w-full rounded-2xl border border-white/12 bg-black/40 px-5 py-3.5 focus:border-[#c8ff00]" />
                  </label>
                  <label className="block">
                    <span className="text-sm font-semibold text-white/70">شماره موبایل</span>
                    <input required inputMode="tel" placeholder="۰۹۱۲ ـــ ـــــ" className="mt-2 w-full rounded-2xl border border-white/12 bg-black/40 px-5 py-3.5 focus:border-[#c8ff00]" />
                  </label>
                  <label className="block">
                    <span className="text-sm font-semibold text-white/70">هدف تو چیست؟</span>
                    <select className="mt-2 w-full appearance-none rounded-2xl border border-white/12 bg-black/40 px-5 py-3.5 focus:border-[#c8ff00]">
                      <option>کاهش وزن و چربی‌سوزی</option>
                      <option>افزایش عضله و قدرت</option>
                      <option>فرم‌دهی و تناسب اندام</option>
                      <option>انعطاف و آرامش (یوگا)</option>
                    </select>
                  </label>
                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#c8ff00] py-4 text-base font-black text-black transition hover:bg-white active:scale-[0.98]">
                    رزرو جلسهٔ رایگان
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <p className="text-center text-xs text-white/40">با ثبت فرم، شرایط استفاده از دات را می‌پذیرید.</p>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
