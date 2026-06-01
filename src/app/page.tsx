"use client";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  HandHeart,
  HeartPulse,
  LineChart,
  Megaphone,
  School,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
};

const navLinks = [
  ["Home", "home"],
  ["Research Question", "research"],
  ["Youth Impact", "youth"],
  ["Community Impact", "community"],
  ["Survey Results", "survey"],
  ["Pressure", "pressure"],
  ["Recommendations", "recommendations"],
  ["Sources", "sources"],
];

const stats: Stat[] = [
  { value: 75, suffix: "%", label: "Watch professional sports", detail: "Sports are part of many people's everyday lives." },
  { value: 53.1, suffix: "%", label: "Inspired by a professional athlete", detail: "Role models can shape goals and effort." },
  { value: 65.6, suffix: "%", label: "Sports matter for young people", detail: "Respondents connect sports with youth development." },
  { value: 59.4, suffix: "%", label: "Events connect communities", detail: "Shared support can build belonging." },
  { value: 59.4, suffix: "%", label: "Local economic benefit", detail: "Events may support spending near sports activity." },
  { value: 65.6, suffix: "%", label: "Pressure is a concern", detail: "Motivation can become unhealthy pressure." },
  { value: 71.9, suffix: "%", label: "Invest in youth sports", detail: "Most respondents support stronger programs." },
  { value: 68.8, suffix: "%", label: "Positive effect overall", detail: "People see benefits, but not without risks." },
];

const lenses = [
  {
    title: "Social Lens",
    icon: Users,
    items: ["inspiration", "role models", "teamwork", "confidence", "pressure", "youth development"],
  },
  {
    title: "Economic Lens",
    icon: CircleDollarSign,
    items: ["local businesses", "tickets", "food sales", "transportation", "merchandise", "jobs"],
  },
  {
    title: "Civic Lens",
    icon: ShieldCheck,
    items: ["youth programs", "community investment", "inclusion", "safe coaching", "public responsibility", "support"],
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const frames = 50;
    const timer = window.setInterval(() => {
      frame += 1;
      setShown(Number(((value * frame) / frames).toFixed(value % 1 ? 1 : 0)));
      if (frame >= frames) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl"
      >
        <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-[#0f7c8f]">{eyebrow}</p>
        <h2 className="max-w-4xl text-3xl font-black tracking-tight text-[#0b1727] sm:text-5xl">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`rounded-2xl border border-[#d9e7ee] bg-white p-6 shadow-[0_18px_50px_rgba(12,41,64,0.09)] ring-1 ring-white/70 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function StatCard({ stat }: { stat: Stat }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-600">{stat.label}</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">{stat.detail}</p>
        </div>
        <BarChart3 className="shrink-0 text-[#f97316]" />
      </div>
      <p className="mt-5 text-4xl font-black text-[#0b1727]">
        <CountUp value={stat.value} suffix={stat.suffix} />
      </p>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#e8f1f5]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(stat.value, 100)}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-full rounded-full bg-gradient-to-r from-[#0ea5c6] via-[#2eb872] to-[#ff9f1c]"
        />
      </div>
    </Card>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f8fb] text-[#0b1727]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d9e7ee]/90 bg-white/88 shadow-sm backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button onClick={() => scrollToId("home")} className="flex items-center gap-2 text-left font-black text-[#0b1727]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0f7c8f] text-white shadow-lg shadow-cyan-900/10">
              <Trophy size={19} />
            </span>
            <span className="hidden sm:block">Beyond the Score</span>
          </button>
          <div className="hidden items-center gap-5 text-sm font-bold text-slate-600 lg:flex">
            {navLinks.map(([label, id]) => (
              <button key={id} onClick={() => scrollToId(id)} className="transition hover:text-[#0f7c8f]">
                {label}
              </button>
            ))}
          </div>
          <button onClick={() => scrollToId("survey")} className="rounded-xl bg-[#f97316] px-4 py-2 text-sm font-black text-white shadow-lg shadow-orange-500/20 transition hover:bg-[#ea580c]">
            See Key Findings
          </button>
        </nav>
      </header>

      <section id="home" className="soft-grid relative overflow-hidden bg-white pt-16">
        <div className="absolute inset-0">
          <video
            src="/herobg.mp4"
            poster="/beyond-score-hero.png"
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-[#f7fbff]/72 to-white/18" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f4f8fb] to-transparent" />
        </div>
        <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }} className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-[#bee6ee] bg-[#e6f7fb] px-4 py-2 text-sm font-black text-[#0e6371] shadow-sm">
              Grade 12 Capstone Project | CIA First International School, 2026
            </p>
            <h1 className="text-5xl font-black tracking-tight text-[#0b1727] sm:text-7xl">Beyond the Score</h1>
            <p className="mt-6 text-xl font-semibold leading-8 text-slate-700">
              Exploring how professional sports inspire young athletes, connect communities, support local economies, and create pressure.
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              Professional sports are more than entertainment. They influence how young people see success, how communities come together, and how society invests in youth development.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId("research")} className="inline-flex items-center gap-2 rounded-xl bg-[#0f7c8f] px-5 py-3 font-black text-white shadow-lg shadow-cyan-900/20 transition hover:bg-[#0c6676]">
                Explore the Research <ArrowRight size={18} />
              </button>
              <button onClick={() => scrollToId("survey")} className="inline-flex items-center gap-2 rounded-xl border border-[#d9e7ee] bg-white px-5 py-3 font-black text-[#0b1727] shadow-sm transition hover:border-[#ffb454] hover:text-[#c55f00]">
                View Survey Results <LineChart size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Section id="research" eyebrow="Research Question" title="To what extent do professional sports affect society, especially young athletes and local communities?">
        <div className="mt-8 rounded-3xl border border-[#cfe8ef] bg-gradient-to-br from-[#e9f8fb] via-white to-[#eaf8ef] p-8 shadow-sm">
          <p className="max-w-4xl text-xl font-semibold leading-9 text-slate-700">
            This project studies professional sports through three lenses: social, economic, and civic. These lenses help explain how sports affect young athletes, local businesses, community connection, and youth sports programs.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {lenses.map(({ title, icon: Icon, items }) => (
            <Card key={title}>
              <Icon className="mb-4 text-sky-700" size={34} />
              <h3 className="text-xl font-black text-slate-950">{title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="matter" eyebrow="Why It Matters" title="Professional Sports Are More Than Games" className="bg-white">
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            [Award, "Inspiration", "Professional athletes can motivate young people to train harder, stay active, and believe in their goals."],
            [Target, "Youth Development", "Sports can teach teamwork, discipline, leadership, communication, respect, and resilience."],
            [Users, "Community Connection", "Sports events can bring people together through shared support, school spirit, and local pride."],
            [Building2, "Economic Activity", "Sports events can support local businesses through spending on tickets, food, transportation, and merchandise."],
          ].map(([Icon, title, text]) => (
            <Card key={title as string}>
              <Icon className="mb-4 text-emerald-600" size={34} />
              <h3 className="text-xl font-black">{title as string}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text as string}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="youth" eyebrow="Youth Impact" title="How Sports Shape Young Athletes">
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="border-[#bdebd2] bg-[#ecfff4]">
            <h3 className="text-2xl font-black text-[#115c38]">Positive Effects</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["builds confidence", "encourages physical activity", "teaches discipline", "develops teamwork", "creates friendships", "motivates goal-setting"].map((item) => (
                <p key={item} className="flex items-center gap-2 font-semibold text-[#115c38]"><CheckCircle2 size={18} /> {item}</p>
              ))}
            </div>
          </Card>
          <Card className="border-[#ffd8a8] bg-[#fff7ed]">
            <h3 className="text-2xl font-black text-[#8a3b12]">Possible Risks</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["pressure to win", "fear of failure", "comparison with professional athletes", "stress from parents or coaches", "burnout", "losing enjoyment in sports"].map((item) => (
                <p key={item} className="flex items-center gap-2 font-semibold text-[#8a3b12]"><Megaphone size={18} /> {item}</p>
              ))}
            </div>
          </Card>
        </div>
        <p className="mt-8 max-w-4xl rounded-2xl bg-white p-6 text-lg font-semibold leading-8 text-slate-700 shadow-sm">
          Professional sports can motivate young athletes, but young people need support so that sports stay healthy, enjoyable, and balanced.
        </p>
      </Section>

      <Section id="community" eyebrow="Community Impact" title="How Sports Connect Communities" className="bg-white">
        <div className="mt-10 rounded-3xl border border-[#d9e7ee] bg-[#f7fbfd] p-6 shadow-inner">
          <div className="grid gap-4 md:grid-cols-6">
            {["Teams", "Families", "Schools", "Fans", "Local Businesses", "Youth Programs"].map((node, index) => (
              <motion.div
                key={node}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="rounded-2xl border border-[#cfe8ef] bg-white p-4 text-center font-black text-[#17324d] shadow-sm"
              >
                {node}
              </motion.div>
            ))}
          </div>
        </div>
        <p className="mt-7 max-w-4xl text-lg leading-8 text-slate-600">
          When people support the same team or athlete, sports can create shared identity and community pride. Sports events can also create opportunities for families, students, and local businesses to connect.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Community Pride", "Sports can make people feel proud of their school, city, country, or local team."],
            ["Shared Experiences", "Watching games together can create social connection and belonging."],
            ["Local Participation", "Sports events can encourage volunteering, school activities, and youth involvement."],
          ].map(([title, text]) => (
            <Card key={title}>
              <HandHeart className="mb-4 text-sky-700" />
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="economy" eyebrow="Economic Impact" title="The Local Economy Behind Sports">
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <Card>
            <div className="grid gap-3 sm:grid-cols-4">
              {["Sports Event", "Fans Attend", "Money Spent", "Local Businesses Benefit"].map((step, index) => (
                <div key={step} className="rounded-2xl bg-[#e9f8fb] p-5 text-center">
                  <p className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-[#0f7c8f] font-black text-white">{index + 1}</p>
                  <p className="font-black text-slate-800">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["tickets", "food and drinks", "transportation", "parking", "sports clothing", "hotels", "local shops"].map((item) => (
                <span key={item} className="rounded-full bg-[#fff0dc] px-3 py-2 text-sm font-bold text-[#a24709]">{item}</span>
              ))}
            </div>
          </Card>
          <Card className="border-[#d9e7ee] bg-white text-[#0b1727]">
            <CircleDollarSign className="mb-4 text-[#0f7c8f]" size={36} />
            <p className="text-lg font-semibold leading-8 text-[#17324d]">
              Sports can bring economic benefits, but not every community benefits equally. Some profits may go to large teams, stadiums, or sponsors instead of local people.
            </p>
          </Card>
        </div>
      </Section>

      <Section id="survey" eyebrow="Survey Results" title="What the Survey Found" className="bg-white">
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          The survey collected <span className="font-black text-slate-950">32 responses</span>. Most people see professional sports as positive, but many also recognize that pressure on young athletes is a serious concern.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => <StatCard key={stat.label} stat={stat} />)}
        </div>
      </Section>

      <Section id="pressure" eyebrow="Pressure" title="When Sports Become Too Much">
        <div className="mt-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <Card className="border-[#ffd8a8] bg-[#fff7ed]">
            <HeartPulse className="mb-5 text-[#e86f1c]" size={40} />
            <p className="text-5xl font-black text-[#c55f00]"><CountUp value={65.6} suffix="%" /></p>
            <p className="mt-4 text-lg font-semibold leading-8 text-[#8a3b12]">believe professional sports can create too much pressure on young athletes.</p>
          </Card>
          <Card>
            <p className="text-lg leading-8 text-slate-600">
              Young athletes may feel pressure to win, perform perfectly, or become like famous professional athletes. This pressure can reduce enjoyment and may lead to stress, low confidence, or burnout.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid grid-cols-2 bg-slate-100 text-sm font-black text-slate-700">
                <p className="p-4">Healthy Motivation</p>
                <p className="p-4">Unhealthy Pressure</p>
              </div>
              {[
                ["Wanting to improve", "Fear of disappointing others"],
                ["Enjoying practice", "Feeling forced to train"],
                ["Learning from mistakes", "Feeling ashamed of mistakes"],
                ["Building confidence", "Comparing yourself to professionals"],
                ["Playing with teammates", "Only caring about winning"],
              ].map(([healthy, pressure]) => (
                <div key={healthy} className="grid grid-cols-2 border-t border-slate-200 text-sm">
                  <p className="p-4 text-emerald-800">{healthy}</p>
                  <p className="p-4 text-orange-800">{pressure}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section id="culture" eyebrow="Healthy Culture" title="A Better Way to Support Young Athletes" className="bg-white">
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Focus on Effort", "Celebrate improvement, not only winning."],
            ["Keep Sports Enjoyable", "Young athletes should still have fun."],
            ["Teach Life Skills", "Sports should build teamwork, respect, and confidence."],
            ["Support Mental Health", "Coaches and parents should notice stress and burnout."],
            ["Include Everyone", "Sports programs should welcome students with different skill levels."],
            ["Balance Competition", "Competition can be healthy, but it should not become harmful."],
          ].map(([title, text]) => (
            <Card key={title}>
              <CheckCircle2 className="mb-4 text-emerald-600" />
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="investment" eyebrow="Community Investment" title="Why Youth Sports Programs Matter">
        <p className="mt-6 text-5xl font-black text-sky-700"><CountUp value={71.9} suffix="%" /></p>
        <p className="mt-2 max-w-3xl text-lg leading-8 text-slate-600">believe communities should invest more money in youth sports programs.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["safe sports facilities", "affordable programs", "trained coaches", "sports equipment", "inclusive teams", "mental health support", "after-school activities", "community tournaments"].map((item) => (
            <Card key={item} className="p-5">
              <School className="mb-3 text-sky-700" />
              <p className="font-black capitalize">{item}</p>
            </Card>
          ))}
        </div>
        <p className="mt-8 max-w-4xl text-lg leading-8 text-slate-600">
          Investing in youth sports is not only about creating professional athletes. It is about helping young people become healthier, more confident, more responsible, and more connected.
        </p>
      </Section>

      <Section id="recommendations" eyebrow="Recommendations" title="Recommendations for a Positive Sports Future" className="bg-white">
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["For Communities", "Invest in safe, affordable, and inclusive youth sports programs."],
            ["For Coaches", "Focus on development, teamwork, respect, and enjoyment instead of only winning."],
            ["For Parents", "Encourage young athletes without creating unhealthy pressure."],
            ["For Schools", "Make sports accessible to different students, not only the most talented athletes."],
            ["For Professional Athletes", "Use their influence to promote positive values, education, mental health, and community service."],
            ["For Local Leaders", "Balance sports investment with other public needs such as education and health."],
          ].map(([title, text]) => (
            <Card key={title}>
              <ShieldCheck className="mb-4 text-sky-700" />
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="final" eyebrow="Final Message" title="Sports Should Build People, Not Break Them">
        <div className="mt-8 rounded-3xl bg-gradient-to-br from-[#0f7c8f] via-[#2eb872] to-[#102a43] p-8 text-white shadow-xl shadow-cyan-900/10">
          <p className="max-w-4xl text-xl font-semibold leading-9">
            Professional sports can inspire young athletes, unite communities, and support local economies. However, the impact is strongest when sports are balanced, inclusive, and focused on personal growth rather than only winning.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Support Youth Sports", "Promote Healthy Competition", "Share the Research"].map((label) => (
              <button key={label} className="rounded-xl bg-white px-5 py-3 font-black text-[#0b1727] transition hover:bg-[#fff0dc]">
                {label}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <footer id="sources" className="scroll-mt-24 border-t border-slate-200 bg-slate-950 px-5 py-12 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xl font-black">Created by HengSovan Heang</p>
            <p className="mt-2 text-slate-300">Grade 12 Capstone Project</p>
            <p className="text-slate-300">CIA First International School, 2026</p>
          </div>
          <div>
            <p className="font-black uppercase tracking-[0.18em] text-sky-300">Source Credits</p>
            <p className="mt-3 leading-8 text-slate-300">
              World Health Organization physical activity resources; CDC health benefits of physical activity for children; Project Play youth sports benefits; EUROPA sports and civic research; student survey data, 32 responses; capstone research findings.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
