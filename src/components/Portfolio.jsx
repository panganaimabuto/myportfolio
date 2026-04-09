import React, { useState } from 'react'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --bg: #ffffff;
    --surface: #ffffff;
    --accent: #ff1723;
    --accent2: #ff4d6d;
    --text: #000000;
    --muted: #000000;
    --border: rgba(0, 0, 0, 0.07);
  }

  #portfolio {
    padding: 100px 0;
    overflow: hidden;
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
  }
  #portfolio .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
  }

  /* ── Section Title ── */
  #portfolio .section-title {
    text-align: center;
    margin-bottom: 56px;
  }
  #portfolio .section-title .light-label {
    display: block;
    font-size: 11px;
    letter-spacing: 6px;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
  }
  #portfolio .section-title h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(52px, 8vw, 96px);
    line-height: 0.9;
    color: var(--text);
  }
  #portfolio .section-title h2 span { color: var(--accent); }

  /* ── Filter Tabs ── */
  #portfolio .portfolio-tabs {
    display: flex;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 48px;
  }
  #portfolio .portfolio-tabs .filter {
    cursor: pointer;
    padding: 8px 22px;
    border-radius: 100px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    border: 1px solid var(--border);
    color: var(--muted);
    background: transparent;
    transition: all 0.25s;
    user-select: none;
  }
  #portfolio .portfolio-tabs .filter:hover,
  #portfolio .portfolio-tabs .filter.active {
    background: var(--accent);
    border-color: var(--accent);
    color: #0a0a0f;
  }

  /* ── Grid Cards ── */
  #portfolio .portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;
  }
  #portfolio .ms-project-box {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 28px;
    transition: transform 0.3s, border-color 0.3s;
    animation: fadeUp 0.4s ease forwards;
  }
  #portfolio .ms-project-box:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
  }
  #portfolio .ms-project-box h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 26px;
    letter-spacing: 1px;
    margin-bottom: 6px;
    color: var(--text);
  }
  #portfolio .ms-project-box .links a {
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--accent);
    text-decoration: none;
  }
  #portfolio .ms-project-box p {
    margin: 14px 0;
    font-size: 13px;
    line-height: 1.7;
    color: var(--muted);
  }
  #portfolio .ms-project-box p a { color: var(--accent); text-decoration: none; }
  #portfolio .ms-info {
    display: flex;
    gap: 16px;
    margin-top: 16px;
    align-items: flex-start;
  }
  #portfolio .portfolio-img {
    flex-shrink: 0;
    width: 100px;
    height: 80px;
    border-radius: 10px;
    overflow: hidden;
    background: #222;
    position: relative;
  }
  #portfolio .portfolio-img div {
    display: block;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
  }
  #portfolio .ms-detail ul { list-style: none; }
  #portfolio .ms-detail ul li {
    font-size: 12px;
    color: var(--muted);
    margin-bottom: 4px;
    line-height: 1.5;
  }
  #portfolio .ms-detail ul li a {
    color: var(--accent);
    text-decoration: none;
  }
  #portfolio .ms-detail ul li a:hover {
    text-decoration: underline;
  }

  /* ── Graphics wrapper ── */
  #portfolio .graphics-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
    animation: fadeUp 0.4s ease forwards;
  }

  /* ── Graphics 4-image strip ── */
  #portfolio .graphics-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  #portfolio .gfx-card {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--border);
    background: var(--surface);
    cursor: pointer;
    width: 100%;
    height: 300px;
  }
  #portfolio .gfx-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    transition: transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  #portfolio .gfx-card:hover::before { transform: scale(1.07); }

  #portfolio .gfx-card-1::before { background-image: url('assets/img/portfolio/a8.jpg'); background-color: #1b2a4a; }
  #portfolio .gfx-card-2::before { background-image: url('assets/img/portfolio/a1.jpg'); background-color: #2a1b3d; }
  #portfolio .gfx-card-3::before { background-image: url('assets/img/portfolio/a2.jpg'); background-color: #1a3a2a; }
  #portfolio .gfx-card-4::before { background-image: url('assets/img/portfolio/a3.jpg'); background-color: #3a1a1a; }

  #portfolio .gfx-card-5::before { background-image: url('assets/img/portfolio/a4.jpg'); background-color: #2a2a1b; }
  #portfolio .gfx-card-6::before { background-image: url('assets/img/portfolio/a5.jpg'); background-color: #1b3a3a; }
  #portfolio .gfx-card-7::before { background-image: url('assets/img/portfolio/a6.jpg'); background-color: #3a1b2a; }
  #portfolio .gfx-card-8::before { background-image: url('assets/img/portfolio/a7.jpg'); background-color: #1a1a3a; }

  #portfolio .gfx-card-51::before { background-image: url('assets/img/portfolio/x1.png'); background-color: #2a2a1b; }
  #portfolio .gfx-card-61::before { background-image: url('assets/img/portfolio/x2.png'); background-color: #1b3a3a; }
  #portfolio .gfx-card-71::before { background-image: url('assets/img/portfolio/x3.png'); background-color: #3a1b2a; }
  #portfolio .gfx-card-81::before { background-image: url('assets/img/portfolio/x4.png'); background-color: #1a1a3a; }

  #portfolio .gfx-card-11::before { background-image: url('assets/img/portfolio/x5.png'); background-color: #2a2a1b; }
  #portfolio .gfx-card-21::before { background-image: url('assets/img/portfolio/x6.png'); background-color: #1b3a3a; }
  #portfolio .gfx-card-31::before { background-image: url('assets/img/portfolio/x7.png'); background-color: #3a1b2a; }
  #portfolio .gfx-card-41::before { background-image: url('assets/img/portfolio/x8.png'); background-color: #1a1a3a; }

  #portfolio .gfx-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.15) 55%, transparent 100%);
  }
  #portfolio .gfx-card-info {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 20px 18px;
    z-index: 2;
    transform: translateY(6px);
    transition: transform 0.35s ease;
  }
  #portfolio .gfx-card:hover .gfx-card-info { transform: translateY(0); }
  #portfolio .gfx-tag {
    display: inline-block;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--accent);
    background: rgba(255,23,35,0.12);
    border: 1px solid rgba(255,23,35,0.3);
    padding: 3px 10px;
    border-radius: 100px;
    margin-bottom: 8px;
  }
  #portfolio .gfx-card-info h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 20px;
    letter-spacing: 0.5px;
    color: #fff;
    line-height: 1.1;
    margin-bottom: 4px;
  }
  #portfolio .gfx-card-info p {
    font-size: 11px;
    color: rgba(255,255,255,0.55);
    line-height: 1.5;
    opacity: 0;
    max-height: 0;
    overflow: hidden;
    margin: 0;
    transition: opacity 0.35s ease 0.05s, max-height 0.35s ease;
  }
  #portfolio .gfx-card:hover .gfx-card-info p { opacity: 1; max-height: 60px; }
  #portfolio .gfx-plus {
    position: absolute;
    top: 16px; right: 16px;
    width: 34px; height: 34px;
    border-radius: 50%;
    background: var(--accent);
    color: #fff;
    font-size: 20px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 3;
    opacity: 0;
    transform: scale(0.7);
    transition: opacity 0.3s, transform 0.3s;
  }
  #portfolio .gfx-card:hover .gfx-plus { opacity: 1; transform: scale(1); }

  /* ── Animations ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    #portfolio .graphics-row { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 640px) {
    #portfolio .ms-info { flex-direction: column; }
  }
  @media (max-width: 480px) {
    #portfolio .graphics-row { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  }
`

const FILTERS = [
  { label: 'WEBSITES',      value: 'design' },

  { label: 'GRAPHICS',    value: 'graphics' },
  { label: 'UX/UI',   value: 'templates' },
]

// ── Graphics tab data ──
const GRAPHICS_ROW_1 = [
  { id: 1, cls: 'gfx-card-1', tag: 'Graphics',  desc: 'Design' },
  { id: 2, cls: 'gfx-card-2', tag: 'Graphics',    desc: 'Design' },
  { id: 3, cls: 'gfx-card-3', tag: 'Graphics',     desc: 'Design' },
  { id: 4, cls: 'gfx-card-4', tag: 'Graphics',      desc: 'Design'},
]
const GRAPHICS_ROW_2 = [
  { id: 5, cls: 'gfx-card-5', tag: 'Graphics',       desc: 'Design' },
  { id: 6, cls: 'gfx-card-6', tag: 'Graphics',         desc: 'Design' },
  { id: 7, cls: 'gfx-card-7', tag: 'Graphics',          desc: 'Design' },
  { id: 8, cls: 'gfx-card-8', tag: 'Graphics',            desc: 'Design' },
]

// ── Templates tab data (edit independently from graphics) ──
const TEMPLATES_ROW_1 = [
  { id: 1, cls: 'gfx-card-11', tag: 'UI',  desc: 'UX & UI Design' },
  { id: 2, cls: 'gfx-card-21', tag: 'UI',  desc: 'UX & UI Design'},
  { id: 3, cls: 'gfx-card-31', tag: 'UI',  desc: 'UX & UI Design'},
  { id: 4, cls: 'gfx-card-41', tag: 'UI',  desc: 'UX & UI Design'},
]
const TEMPLATES_ROW_2 = [
  { id: 5, cls: 'gfx-card-51', tag: 'UI',  desc: 'UX & UI Design' },
  { id: 6, cls: 'gfx-card-61', tag: 'UI',  desc: 'UX & UI Design' },
  { id: 7, cls: 'gfx-card-71', tag: 'UI',  desc: 'UX & UI Design' },
  { id: 8, cls: 'gfx-card-81', tag: 'UI',  desc: 'UX & UI Design' },
]

const GRID_PROJECTS = [
  {
    id: 1,
    cats: 'design templates',
    title: 'phd - ministries',
    links: [{ label: 'Type', href: '#' }, { label: 'Church', href: '#' }],
    desc: 'The Year of  Divine Uplift ___Psalms 113:7-8',
    href: 'assets/img/portfolio/11.jpg',
    thumb: 'assets/img/portfolio/11.jpg',
    meta: { date: '18, dec - 2025', client: 'phd - ministries', tech: 'React, Nodejs', type: 'Religion', url: 'https://www.phdministries.org' },
  },
  {
    id: 2,
    cats: 'design templates',
    title: 'Zefco technologies',
    links: [{ label: 'Type', href: '#' }, { label: 'Technology', href: '#' }],
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    href: 'assets/img/portfolio/3.jpg',
    thumb: 'assets/img/portfolio/33.jpg',
    meta: { date: '5, Nov - 2025', client: 'Zefco Technologies', tech: 'React, Nodejs', type: 'Technology', url: 'https://www.zefcotech.my>' },
  },
  {
    id: 4,
    cats: 'templates design',
    title: 'UNITED WORLD MUSIC & FILM FESTIVAL',
    links: [{ label: 'Type', href: '#' }, { label: 'Consultancy', href: '#' }],
    desc: 'Accra International Conference Centre & Black Star Square',
    href: 'assets/img/portfolio/8.jpg',
    thumb: 'assets/img/portfolio/8.jpg',
    meta: { date: '23, Oct - 2025', client: 'UNITED WORLD MUSIC & FILM FESTIVAL', tech: 'React | WordPress | PHP ', type: 'Consultancy', url: 'https://uwmff.com/' },
  },
  {
    id: 5,
    cats: 'design templates',
    title: 'Sonshine Global Partners',
      links: [{ label: 'Type', href: '#' }, { label: 'Education', href: '#' }],
    desc: 'Our mission is to provide practical, solution-focused education and agricultural training .',
    href: 'assets/img/portfolio/66.jpg',
    thumb: 'assets/img/portfolio/66.jpg',
    meta: { date: '9, Sep - 2025', client: 'Sonshine Global Partners', tech: 'React | WordPress ', type: 'Institute', url: 'https://sonshineglobal.com/' },
  },
  {
    id: 6,
    cats: 'design templates',
    title: ' Malku Institute',
     links: [{ label: 'Type', href: '#' }, { label: 'Education', href: '#' }],
    desc: 'Empowering Minds,Transforming Lives, Impacting the World',
    href: 'assets/img/portfolio/55.jpg',
    thumb: 'assets/img/portfolio/55.jpg',
    meta: { date: '4, Aug - 2025', client: 'Malku Institute', tech: 'React | WordPress ', type: 'Education', url: 'https://malkuinstitute.org//' },
  },
   {
    id: 7,
    cats: 'templates design',
    title: 'ZIE United Kingdom & Europe',
    links: [{ label: 'Type', href: '#' }, { label: 'Engineering', href: '#' }],
    desc: 'Advancing engineering excellence and global collaboration for Zimbabwean engineers in the diaspora..',
    href: 'assets/img/portfolio/44.jpg',
    thumb: 'assets/img/portfolio/44.jpg',
    meta: { date: '23, Jul - 2025', client: 'ZIE UK& Eu', tech: 'React | WordPress ', type: 'Engineering', url: 'https://zieukeurope.org/' },
  },
 
  {
    id: 8,
    cats: 'design templates',
    title: 'Anesu Travel & Tours',
    links: [{ label: 'Type', href: '#' }, { label: 'Travel', href: '#' }],
    desc: 'Plan Your Trip with Us',
    href: 'assets/img/portfolio/1.png',
    thumb: 'assets/img/portfolio/1.png',
    meta: { date: '05, Jan - 2026', client: 'Anesu Travel & Tours', tech: 'React | WordPress | JavaScript ', type: 'Travel', url: 'https://anesutravelandtours.com/' },
  },
  {
    id: 9,
    cats: 'design templates',
    title: 'Fly Safe USA - Aviation',
    links: [{ label: 'Type', href: '#' }, { label: 'Aviation', href: '#' }],
    desc: 'Elevating Industries Through Advanced Drone Solutions',
    href: 'assets/img/portfolio/2.jpg',
    thumb: 'assets/img/portfolio/2.jpg',
    meta: { date: '5, May - 2025', client: 'Fly Safe USA', tech: 'React | WordPress | JavaScript| PHP ', type: 'Aviation', url: 'https://fly-safe-usa.com/' },
  },
 


 {
    id: 7,
    cats: 'templates design',
    title: 'Illinois Actions for Seniors & Community',
    links: [{ label: 'Type', href: '#' }, { label: 'Nursing', href: '#' }],
    desc: 'If you need to report malpractice, abuse, or mistreatment, please speak with an Investigator.',
    href: 'assets/img/portfolio/3.jpg',
    thumb: 'assets/img/portfolio/3.jpg',
    meta: { date: '3, Jan - 2026', client: 'ILAFS', tech: 'React | WordPress | PHP ', type: 'Nursing', url: 'https://ilafs.org/' },
  },

  {
    id: 11,
    cats: 'design templates',
    title: 'JSL - MEDIA PR',
    links: [{ label: 'Type', href: '#' }, { label: 'Entertainment', href: '#' }],
    desc: 'Bringing Vision to Life: Event Marketing & Production Experts"',
    href: 'assets/img/portfolio/4.jpg',
    thumb: 'assets/img/portfolio/4.jpg',
    meta: { date: '15, Apr - 2025', client: 'JSL Global Media', tech: 'React | WordPress | JavaScript ', type: 'Entertainment', url: 'https://jslmediapr.com/' },
  },
  {
    id: 12,
    cats: 'design templates',
    title: 'Chicago Urban Music Film Festival',
    links: [{ label: 'Type', href: '#' }, { label: 'Entertainment', href: '#' }],
    desc: 'A Platform for Artists, Actors, Directors & Producers to be Seen',
    href: 'assets/img/portfolio/5.jpg',
    thumb: 'assets/img/portfolio/5.jpg',
    meta: { date: '5, Feb - 2026', client: 'Chicago Urban Music ', tech: 'React | WordPress ', type: 'Entertainment', url: 'https://cumff.org/' },
  },
  {
    id: 13,
    cats: 'templates design',
    title: 'Ruach Dance Praise and Worship',
    links: [{ label: 'Type', href: '#' }, { label: 'Religion', href: '#' }],
    desc: 'Join us for this remarkable Conference where Talent, Faith, and Worship converge.',
    href: 'assets/img/portfolio/6.jpg',
    thumb: 'assets/img/portfolio/6.jpg',
    meta: { date: '23, Nov - 2025', client: 'Global Dance Celebration', tech: ' React | WordPress | PHP ', type: 'Religion', url: 'https://ruachdpw.com/' },
  },
]

function GfxCard({ card }) {
  return (
    <div className={`gfx-card ${card.cls}`}>
      <div className="gfx-plus">+</div>
      <div className="gfx-card-info">
        <span className="gfx-tag">{card.tag}</span>
        <h4>{card.title}</h4>
        <p>{card.desc}</p>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('design')

  const visibleProjects = GRID_PROJECTS.filter(p =>
    p.cats.split(' ').includes(active)
  )

  return (
    <>
      <style>{styles}</style>

      <section id="portfolio" className="ms-portfolio padding-tb-80">
        <div className="container">

          {/* Section Title */}
          <div className="section-title">
            <span className="light-label">Portfolio</span>
            <h2>My <span>Projects</span></h2>
          </div>

          {/* Filter Tabs */}
          <div className="portfolio-tabs">
            {FILTERS.map(f => (
              <div
                key={f.value}
                className={`filter${active === f.value ? ' active' : ''}`}
                onClick={() => setActive(f.value)}
              >
                {f.label}
              </div>
            ))}
          </div>

          {/* Graphics — 2 independent rows */}
          {active === 'graphics' && (
            <div className="graphics-wrapper">
              <div className="graphics-row">
                {GRAPHICS_ROW_1.map(card => <GfxCard key={card.id} card={card} />)}
              </div>
              <div className="graphics-row">
                {GRAPHICS_ROW_2.map(card => <GfxCard key={card.id} card={card} />)}
              </div>
            </div>
          )}

          {/* Templates — 2 independent rows */}
          {active === 'templates' && (
            <div className="graphics-wrapper">
              <div className="graphics-row">
                {TEMPLATES_ROW_1.map(card => <GfxCard key={card.id} card={card} />)}
              </div>
              <div className="graphics-row">
                {TEMPLATES_ROW_2.map(card => <GfxCard key={card.id} card={card} />)}
              </div>
            </div>
          )}

          {/* Regular project grid */}
          {active !== 'graphics' && active !== 'templates' && (
            <div className="portfolio-grid">
              {visibleProjects.map(p => (
                <div key={p.id} className="ms-project-box" data-cats={p.cats}>
                  <h3>{p.title}</h3>
                  <div className="links">
                    {p.links.map((l, i) => (
                      <React.Fragment key={l.label}>
                        <a href={l.href}>{l.label}</a>
                        {i < p.links.length - 1 && ' | '}
                      </React.Fragment>
                    ))}
                  </div>
                  <p>{p.desc} <a href="#">.......</a></p>
                  <div className="ms-info">
                    <div className="portfolio-img">
                      <div style={{ backgroundImage: `url(${p.thumb})` }} />
                    </div>
                    <div className="ms-detail">
                      <ul>
                        <li>Date : {p.meta.date}</li>
                        <li>Client : {p.meta.client}</li>
                        <li>Tech : {p.meta.tech}</li>
                        <li>Type : {p.meta.type}</li>
                        <li>
                          {' '}
                          <a
                            href={p.meta.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {p.meta.url}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  )
}
