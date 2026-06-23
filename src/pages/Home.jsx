import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, PlayCircle, Trophy, Users, Rocket, GraduationCap,
  Award, Network, Sparkles, Crown, ChevronRight,
} from 'lucide-react';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Counter from '../components/motion/Counter';
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal';
import Marquee from '../components/marketing/Marquee';
import EventCard from '../components/marketing/EventCard';
import { eventService } from '../services/authService';

const stats = [
  { v: 500, s: '+', label: 'Colleges connected' },
  { v: 10000, s: '+', label: 'Students registered' },
  { v: 2500, s: '+', label: 'Ambassadors active' },
  { v: 5000, s: '+', label: 'Internships offered' },
];

const benefits = [
  [GraduationCap, 'Career Acceleration', 'Internship priority, mock interviews, resume reviews & 1:1 mentorship from industry experts.'],
  [Sparkles, 'Premium Learning', 'Free workshops on AI/ML, Cloud, Full Stack & Cyber Security with an exclusive learning portal.'],
  [Award, 'Recognition', 'Digital ID, LinkedIn features, trophies, awards & verifiable certificates.'],
  [Network, 'Exclusive Network', 'VIP events, a closed community and access to founders, recruiters & officials.'],
  [Rocket, 'Real Projects', 'Hands-on exposure to live tech initiatives and statewide campaigns.'],
  [Trophy, 'Gamified Growth', 'Earn points, climb leaderboards and unlock Bronze → Platinum reward tiers.'],
];

const journey = [
  ['01', 'Campus Ambassador', 'Promote & coordinate on your campus, run awareness drives and build your first community.', 'from-primary-500 to-primary-700'],
  ['02', 'Senior Ambassador', 'Lead multiple colleges, mentor campus ambassadors and own district activities.', 'from-secondary-500 to-secondary-700'],
  ['03', 'District Lead', 'Coordinate the district ecosystem, organise mega events and report on impact.', 'from-accent-500 to-accent-700'],
  ['04', 'State Council', 'Join the top 20–30 statewide — strategy, innovation forums and special access.', 'from-amber-400 to-amber-600'],
];

const topRanks = [
  { n: 'Rahul Patil', pts: 540 },
  { n: 'Sneha Joshi', pts: 210 },
  { n: 'Aarav Shah', pts: 180 },
];

const testimonials = [
  ['Aarav S.', 'TE · Engineering', 'Being a Sumago Ambassador got me an internship interview in my second year. The mentorship is unreal.'],
  ['Priya K.', 'MBA', 'The leaderboard made it addictive — I learned real event management running campus drives.'],
  ['Rohan D.', 'Polytechnic', 'Free AI workshops plus a certificate that actually stands out on my resume.'],
];

export default function Home() {
  const [events, setEvents] = useState([]);
  useEffect(() => { eventService.list().then((e) => setEvents(e.slice(0, 3))).catch(() => {}); }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-grad-aurora text-white">
        <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-50" />
        <motion.div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl"
          animate={{ y: [0, -20, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
        <div className="container-x relative grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                <Sparkles size={14} /> Cohort 2026 · Limited Seats
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                Lead the Future.<br />Build your career with <span className="text-gradient">Sumago</span>.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-lg text-white/80">
                A statewide student leadership & innovation movement for Engineering, Polytechnic,
                MBA, MCA & BCA students. Learn, lead, get recognised — and get hired.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button as={Link} to="/register" size="lg">Apply Now <ArrowRight size={18} /></Button>
                <Button variant="ghost-light" size="lg"><PlayCircle size={18} /> Watch film</Button>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
                <span><Counter value={500} suffix="+" className="font-display text-xl font-extrabold text-white" /> Colleges</span>
                <span><Counter value={10000} suffix="+" className="font-display text-xl font-extrabold text-white" /> Students</span>
                <span><Counter value={2500} suffix="+" className="font-display text-xl font-extrabold text-white" /> Ambassadors</span>
              </div>
            </Reveal>
          </div>
          <div className="relative hidden lg:col-span-5 lg:block">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="glass rounded-lg p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold"><Trophy size={16} className="text-amber-300" /> Live Leaderboard</span>
                <Badge tone="ok" dot>Live</Badge>
              </div>
              {topRanks.map((r, i) => (
                <div key={r.n} className="flex items-center justify-between border-b border-white/10 py-2 last:border-0">
                  <span className="text-sm"><span className="mr-2 font-bold">#{i + 1}</span>{r.n}</span>
                  <span className="points-pill">{r.pts}</span>
                </div>
              ))}
            </motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -left-6 bottom-6 flex items-center gap-3 rounded-lg p-4">
              <Users size={22} className="text-accent-300" />
              <div><div className="font-display text-lg font-extrabold">+1,240</div><div className="text-xs text-white/70">joined this week</div></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STAT BAND ===== */}
      <section className="container-x relative z-10 -mt-10">
        <Stagger className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <Card className="p-5 text-center">
                <div className="font-display text-2xl font-extrabold text-primary-700 sm:text-3xl"><Counter value={s.v} suffix={s.s} /></div>
                <div className="mt-1 text-sm font-semibold text-slate-500">{s.label}</div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ===== WHY JOIN ===== */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <div className="eyebrow mb-2">Why Join</div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">More than a campus rep program</h2>
            <p className="mt-3 text-slate-500">A career transformation & leadership development platform — designed so students genuinely benefit.</p>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([Icon, title, desc]) => (
              <StaggerItem key={title}>
                <Card hover className="h-full p-6">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary-100 text-primary-600"><Icon size={26} /></div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{desc}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===== THE JOURNEY (redesigned, animated) ===== */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mb-4">
            <div className="eyebrow">The path you'll walk</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-snug sm:text-4xl lg:text-[2.75rem]">
              From your first campus drive to a seat on the{' '}
              <span className="text-gradient">State Leadership Council</span> — a journey built to grow you.
            </h2>
          </Reveal>

          {/* Animated connecting line + milestone nodes */}
          <div className="relative mt-16">
            <motion.div
              className="absolute left-0 top-7 hidden h-1 origin-left rounded-full bg-gradient-to-r from-primary-500 via-secondary-500 to-amber-500 lg:block"
              style={{ right: 0 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="grid gap-8 lg:grid-cols-4">
              {journey.map(([num, title, body, grad], i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.15 }}
                  className="relative"
                >
                  <div className={`relative z-10 mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${grad} font-display text-lg font-extrabold text-white shadow-brand`}>
                    {num}
                  </div>
                  <Card hover className="h-full p-5">
                    <h3 className="text-base font-bold">{title}</h3>
                    <p className="mt-2 text-sm text-slate-500">{body}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== LEADERBOARD PREVIEW ===== */}
      <section className="relative overflow-hidden bg-ink-base py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-30" />
        <div className="container-x relative">
          <Reveal className="mb-12 text-center">
            <div className="eyebrow mb-2 text-accent-400">Compete & Climb</div>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">The statewide leaderboard</h2>
          </Reveal>
          <div className="mx-auto flex max-w-2xl items-end justify-center gap-3 sm:gap-6">
            {[{ ...topRanks[1], rank: 2, h: 'h-28', g: 'from-slate-200 to-slate-400' },
              { ...topRanks[0], rank: 1, h: 'h-36', g: 'from-amber-300 to-amber-500' },
              { ...topRanks[2], rank: 3, h: 'h-24', g: 'from-orange-300 to-orange-500' }].map((r, i) => (
              <motion.div key={r.n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }} className="flex flex-1 flex-col items-center">
                {r.rank === 1 && <Crown className="mb-1 text-amber-300" />}
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10 font-bold">{r.n[0]}</div>
                <div className="mt-2 text-sm font-semibold">{r.n.split(' ')[0]}</div>
                <div className="points-pill my-2">{r.pts}</div>
                <div className={`grid w-full place-items-start justify-center rounded-t-lg bg-gradient-to-b ${r.g} ${r.h} pt-2 font-display text-2xl font-extrabold text-ink-base`}>#{r.rank}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button as={Link} to="/leaderboard" variant="ghost-light">See full leaderboard <ChevronRight size={16} /></Button>
          </div>
        </div>
      </section>

      {/* ===== EVENTS (dynamic, equal height) ===== */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow mb-2">What's happening</div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Upcoming events</h2>
            </div>
            <Button as={Link} to="/events" variant="ghost" size="sm">View all <ArrowRight size={16} /></Button>
          </Reveal>
          {events.length ? (
            <Stagger className="grid items-stretch gap-5 md:grid-cols-3">
              {events.map((e) => (
                <StaggerItem key={e.id} className="h-full"><EventCard event={e} /></StaggerItem>
              ))}
            </Stagger>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-80 rounded-md" />)}</div>
          )}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mb-12 text-center">
            <div className="eyebrow mb-2">Student Voices</div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Ambassadors love it</h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {testimonials.map(([name, meta, quote]) => (
              <StaggerItem key={name}>
                <Card className="h-full p-6">
                  <p className="text-slate-600">“{quote}”</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-primary-100 font-bold text-primary-700">{name[0]}</span>
                    <div><div className="font-semibold">{name}</div><div className="text-sm text-slate-500">{meta}</div></div>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===== PARTNERS ===== */}
      <section className="py-14">
        <div className="container-x text-center"><p className="eyebrow mb-6">Backed by an ecosystem of</p></div>
        <Marquee items={['Engineering Colleges', 'Startup Cells', 'Incubation Centres', 'Industry Associations', 'Govt. Skill Initiatives', 'Polytechnics', 'MBA Institutes']} />
      </section>

      {/* ===== CTA ===== */}
      <section className="container-x pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-xl bg-grad-brand px-6 py-14 text-center text-white shadow-brand">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Your leadership journey starts here</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">Seats are limited and selection is prestigious. Apply before your district fills up.</p>
            <Button as={Link} to="/register" variant="accent" size="lg" className="mt-7">Apply to be a Sumago Ambassador <ArrowRight size={18} /></Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
