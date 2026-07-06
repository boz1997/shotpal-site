import Link from 'next/link';
import { APP_STORE_URL, seoPages } from '@/lib/pages';

const FEATURES = [
  ['⏱️', 'Shot countdown & reminders', 'A big ring counts down to your next shot — daily, weekly, every 14 days or a custom cadence.'],
  ['🧭', 'Site rotation body map', 'Eight zones, recently used ones fade out, the next best spot is suggested automatically.'],
  ['📈', 'Estimated medication level', 'A half-life based curve shows what\u2019s in your system between shots.'],
  ['⚖️', 'Weight, BMI & goals', 'Trend charts, goal lines and Apple Health sync.'],
  ['🤢', 'Side-effect diary', 'Quick symptom chips on a calendar overlaid with your shot days.'],
  ['📸', 'Progress photo time-lapse', 'Ghost-overlay alignment, before/after slider and a shareable time-lapse.'],
  ['💵', 'Cost & refill tracking', 'Know what your journey costs and never run out unexpectedly.'],
  ['✨', 'Pal, your coach', 'Instant answers from your own data — schedule, levels, patterns, motivation.'],
];

export default function Home() {
  return (
    <main>
      <div className="hero">
        <span className="badge">For Ozempic · Wegovy · Zepbound · Mounjaro</span>
        <h1>Your GLP-1 journey,<br />finally organized</h1>
        <p>Track shots, weight and side effects — and actually see your progress.</p>
        <a className="cta" href={APP_STORE_URL}>Download on the App Store</a>
      </div>

      <section id="features" className="container">
        <h2>Everything your journey needs</h2>
        <div className="grid">
          {FEATURES.map(([icon, title, body]) => (
            <div className="card" key={title}>
              <h3>{icon} {title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="guides" className="container">
        <h2>Guides</h2>
        <div className="grid">
          {seoPages.map((page) => (
            <div className="card" key={page.slug}>
              <h3><Link href={`/${page.slug}`}>{page.title}</Link></h3>
              <p>{page.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
