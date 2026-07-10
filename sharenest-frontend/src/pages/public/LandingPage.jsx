import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLatestItems } from '../../api/itemsApi';
import ResourceCard from '../../components/ResourceCard';
import SkeletonCard from '../../components/SkeletonCard';
import { BsBookHalf, BsLaptop, BsCalculator, BsJournalText, BsArrowRight, BsStarFill } from 'react-icons/bs';

const FEATURES = [
  { icon: <BsBookHalf />,    title: 'Books & Notes',   desc: 'Share textbooks, notes, and study guides with your batchmates.', g: 'bg-gradient-primary' },
  { icon: <BsLaptop />,      title: 'Electronics',     desc: 'Lend or borrow calculators, adapters and USB drives.', g: 'bg-gradient-accent' },
  { icon: <BsCalculator />,  title: 'Lab Equipment',   desc: 'Scientific calculators and lab tools at your fingertips.', g: 'bg-gradient-success' },
  { icon: <BsJournalText />, title: 'Previous Papers',  desc: 'PYQs, guides and reference material for exam prep.', g: 'bg-gradient-warning' },
];

const STATS = [
  { value: '500+', label: 'Resources Shared' },
  { value: '200+', label: 'Active Students'  },
  { value: '98%',  label: 'Satisfaction'     },
  { value: '24/7', label: 'Available'        },
];

const TESTIMONIALS = [
  { name:'Priya Sharma', dept:'CS 3rd Year', text:'ShareNest saved me so much money on textbooks and calculators!', stars:5 },
  { name:'Arjun Mehta',  dept:'Mech 2nd Year', text:'Listed my old lab manuals and someone borrowed them within an hour.', stars:5 },
  { name:'Sneha Patel',  dept:'ECE Final Year', text:'Super clean UI and simple process. Exactly what our campus needed.', stars:5 },
];

export default function LandingPage() {
  const [items, setItems]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'ShareNest – Campus Resource Sharing Platform';
    getLatestItems()
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="sn-hero" id="hero">
        <div className="sn-hero-blob sn-hero-blob-1" />
        <div className="sn-hero-blob sn-hero-blob-2" />
        <div className="container-xl">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6" style={{ position:'relative', zIndex:2 }}>
              <span className="badge mb-4 px-3 py-2"
                style={{ background:'rgba(6,182,212,.18)', color:'#67E8F9', fontSize:'.8rem', borderRadius:100, border:'1px solid rgba(6,182,212,.3)' }}>
                🎓 Built for University Students
              </span>
              <h1>Share Resources,<br /><span className="sn-gradient-text">Save Together</span></h1>
              <p className="mt-3">
                ShareNest is your campus marketplace for sharing books, notes, calculators, and electronics.
                Join hundreds of students already saving time and money.
              </p>
              <div className="d-flex gap-3 mt-4 flex-wrap">
                <Link to="/browse" className="btn btn-lg px-4" id="hero-browse"
                  style={{ background:'var(--accent)', color:'#fff', borderRadius:10 }}>
                  Browse Resources <BsArrowRight className="ms-1" />
                </Link>
                <Link to="/register" className="btn btn-lg btn-outline-light px-4" id="hero-join">Join Free</Link>
              </div>
              <div className="sn-hero-stats">
                {STATS.map((s) => (
                  <div key={s.label} className="sn-hero-stat">
                    <div className="number">{s.value}</div>
                    <div className="label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="col-lg-6 d-none d-lg-flex justify-content-center">
              <div style={{ position:'relative', width:360 }}>
                <div style={{ background:'rgba(255,255,255,.08)', backdropFilter:'blur(12px)', border:'1px solid rgba(255,255,255,.12)', borderRadius:20, padding:'1.5rem', transform:'rotate(-3deg)', position:'absolute', top:20, left:10, right:10 }}>
                  <div style={{ height:140, background:'linear-gradient(135deg,#1D4ED8,#0891B2)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3rem' }}>📚</div>
                  <div style={{ color:'#fff', fontWeight:700, marginTop:'1rem' }}>Advanced Mathematics</div>
                  <div style={{ color:'rgba(255,255,255,.6)', fontSize:'.85rem' }}>by Priya Sharma • Library Block</div>
                </div>
                <div style={{ background:'rgba(255,255,255,.12)', backdropFilter:'blur(12px)', border:'1px solid rgba(255,255,255,.18)', borderRadius:20, padding:'1.5rem', position:'relative', top:165 }}>
                  <div style={{ height:140, background:'linear-gradient(135deg,#0891B2,#22C55E)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3rem' }}>🔬</div>
                  <div style={{ color:'#fff', fontWeight:700, marginTop:'1rem' }}>Scientific Calculator</div>
                  <div style={{ color:'rgba(255,255,255,.6)', fontSize:'.85rem' }}>by Rahul Gupta • Free to Borrow</div>
                  <span style={{ display:'inline-block', marginTop:'.75rem', padding:'.3rem .75rem', background:'rgba(34,197,94,.2)', color:'#86EFAC', borderRadius:100, fontSize:'.78rem', fontWeight:600 }}>✓ Available Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding:'5rem 0', background:'#fff' }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="sn-tag mb-3 d-inline-block">Why ShareNest</span>
            <h2 className="sn-section-title">Everything you need to share</h2>
            <p className="sn-section-sub">A platform built for every campus resource</p>
          </div>
          <div className="row g-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="col-sm-6 col-lg-3">
                <div className="sn-feature-card">
                  <div className={`sn-feature-icon ${f.g}`}><span className="text-white fs-4">{f.icon}</span></div>
                  <h5 style={{ fontWeight:700, marginBottom:'.5rem' }}>{f.title}</h5>
                  <p className="text-muted mb-0" style={{ fontSize:'.9rem', lineHeight:1.6 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Resources ── */}
      {(loading || items.length > 0) && (
        <section style={{ padding:'5rem 0', background:'var(--bg)' }}>
          <div className="container-xl">
            <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-3">
              <div>
                <span className="sn-tag mb-2 d-block">Fresh Listings</span>
                <h2 className="sn-section-title mb-0">Latest available resources</h2>
              </div>
              <Link to="/browse" className="btn btn-outline-primary" id="see-all">
                See All <BsArrowRight className="ms-1" />
              </Link>
            </div>
            <div className="row g-4">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="col-sm-6 col-lg-4"><SkeletonCard /></div>
                  ))
                : items.map((item) => (
                    <div key={item.id} className="col-sm-6 col-lg-4"><ResourceCard item={item} /></div>
                  ))
              }
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      <section style={{ padding:'5rem 0', background:'var(--secondary)' }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <h2 style={{ color:'#fff', fontWeight:800, marginBottom:0 }}>Loved by students</h2>
          </div>
          <div className="row g-4">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="col-md-4">
                <div style={{ background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', borderRadius:16, padding:'1.75rem', height:'100%' }}>
                  <div className="d-flex gap-1 mb-3">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <BsStarFill key={i} style={{ color:'#FBBF24', fontSize:'.9rem' }} />
                    ))}
                  </div>
                  <p style={{ color:'rgba(255,255,255,.8)', lineHeight:1.7, fontSize:'.95rem' }}>"{t.text}"</p>
                  <div className="d-flex align-items-center gap-2 mt-3">
                    <div className="sn-avatar" style={{ width:36, height:36, fontSize:'.8rem' }}>
                      {t.name.split(' ').map((n) => n[0]).join('').slice(0,2)}
                    </div>
                    <div>
                      <div style={{ color:'#fff', fontWeight:600, fontSize:'.9rem' }}>{t.name}</div>
                      <div style={{ color:'rgba(255,255,255,.4)', fontSize:'.75rem' }}>{t.dept}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding:'5rem 0', background:'linear-gradient(135deg,var(--primary),#0891B2)' }}>
        <div className="container-xl text-center">
          <h2 style={{ color:'#fff', fontWeight:800, fontSize:'2.2rem', marginBottom:'1rem' }}>Ready to start sharing?</h2>
          <p style={{ color:'rgba(255,255,255,.8)', fontSize:'1.1rem', marginBottom:'2rem' }}>Join your campus community today. It's completely free.</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/register" id="cta-register"
              className="btn btn-lg"
              style={{ background:'#fff', color:'var(--primary)', fontWeight:700, borderRadius:10, padding:'.75rem 2rem' }}>
              Create Free Account
            </Link>
            <Link to="/browse" id="cta-browse" className="btn btn-lg btn-outline-light" style={{ borderRadius:10, padding:'.75rem 2rem' }}>
              Browse First
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background:'#0A0F1E', color:'rgba(255,255,255,.5)', padding:'2rem 0', textAlign:'center' }}>
        <div className="container-xl">
          <div style={{ fontWeight:800, fontSize:'1.1rem', color:'#fff', marginBottom:'.5rem' }}>🏫 ShareNest</div>
          <p style={{ fontSize:'.85rem', marginBottom:0 }}>Campus Resource Sharing Platform • Built with ❤️ for Students</p>
        </div>
      </footer>
    </>
  );
}
