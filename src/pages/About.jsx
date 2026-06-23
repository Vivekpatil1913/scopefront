import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Heart, Rocket, Users, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal';
import Counter from '../components/motion/Counter';

const milestones = [
  ['2026', 'The launch', 'Sumago Student Ambassador Program goes live across Maharashtra — a statewide leadership & employability movement.'],
  ['Phase 1', 'Districts onboard', 'Engineering, Polytechnic, MBA, MCA & BCA colleges across 36 districts join the network.'],
  ['Phase 2', 'Learning & careers', 'Free premium workshops, internships and certifications turn ambassadors into hireable talent.'],
  ['Vision', '1 lakh+ community', 'The largest student tech-leadership network in Maharashtra — a talent pipeline and a movement.'],
];

const values = [
  [Target, 'Career-first', 'Every activity ladders up to real internships, skills and recognition.'],
  [Heart, 'Genuinely beneficial', 'Built so students benefit — not used merely for promotion.'],
  [Rocket, 'Technology-led', 'AI, modern tooling and a gamified platform built by an IT company.'],
  [Users, 'Community-driven', 'Peer networks, mentorship and a statewide leadership ecosystem.'],
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grad-aurora py-20 text-white">
        <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-40" />
        <div className="container-x relative">
          <Reveal>
            <div className="eyebrow mb-2 text-accent-300">About the program</div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              We're building Maharashtra's largest student leadership network.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              A career transformation & leadership development program by Sumago Infotech —
              where students learn, lead, get recognised and get hired.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The journey so far — big narrative statement */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-4">The journey so far</div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-4xl font-display text-2xl font-bold leading-snug text-slate-900 sm:text-4xl">
              From a single statewide idea to a network of{' '}
              <span className="text-gradient">500+ colleges</span> and{' '}
              <span className="text-gradient">10,000+ ambassadors</span> — a decade of building
              technology and talent, now turned toward students.
            </p>
          </Reveal>

          {/* Animated vertical timeline */}
          <div className="relative mt-16 pl-8">
            <div className="absolute left-2 top-2 h-full w-px bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-500" />
            <div className="space-y-10">
              {milestones.map(([era, title, body], i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                  className="relative"
                >
                  <span className="absolute -left-[27px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-white ring-4 ring-primary-500" />
                  <div className="text-sm font-bold uppercase tracking-wide text-primary-600">{era}</div>
                  <h3 className="mt-1 text-xl font-bold">{title}</h3>
                  <p className="mt-1 max-w-2xl text-slate-500">{body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-base py-16 text-white">
        <div className="container-x grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {[[500, '+', 'Colleges'], [10000, '+', 'Ambassadors'], [36, '', 'Districts'], [100000, '+', 'Community']].map(([v, s, l]) => (
            <Reveal key={l}>
              <div className="font-display text-3xl font-extrabold sm:text-4xl"><Counter value={v} suffix={s} /></div>
              <div className="mt-1 text-sm text-white/60">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mb-12 text-center">
            <div className="eyebrow mb-2">What we stand for</div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Our values</h2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([Icon, title, body]) => (
              <StaggerItem key={title}>
                <Card hover className="h-full p-6">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary-100 text-primary-600"><Icon size={24} /></div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{body}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-20">
        <div className="rounded-xl bg-grad-brand px-6 py-14 text-center text-white shadow-brand">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Be part of the journey</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">Join thousands of students building their careers with Sumago.</p>
          <Button as={Link} to="/register" variant="accent" size="lg" className="mt-7">Apply Now <ArrowRight size={18} /></Button>
        </div>
      </section>
    </>
  );
}
