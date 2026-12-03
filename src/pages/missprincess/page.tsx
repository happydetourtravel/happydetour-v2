import { useEffect } from 'react'

type Stop = { name: string; note?: string; nye?: boolean }
type Sailing = {
  ship: string
  title: string
  nights: string
  dates: string
  port: string
  price: string
  perNight: string
  stops: Stop[]
  why: string
  perks: string[]
  badges: { text: string; amber?: boolean }[]
  special?: boolean
}

const TEXT_LINK = 'sms:6308231253'
const EMAIL_LINK = 'mailto:eric@happydetour.com?subject=My New Year%27s Virgin Voyage'

// ===== EDIT PRICES HERE =====
// Sea Terrace prices. Update these with Miss Princess's solo fares.
const sailings: Sailing[] = [
  {
    ship: 'Scarlet Lady',
    title: 'Dominican Republic & Bimini New Year’s',
    nights: '5 nights',
    dates: 'Wednesday, December 30, 2026 to Monday, January 4, 2027',
    port: 'Miami',
    price: '$4,143',
    perNight: 'about $829 a night',
    badges: [{ text: 'Lowest price', amber: true }, { text: 'Shortest trip' }],
    stops: [
      { name: 'Miami' },
      { name: 'At sea', note: 'New Year’s Eve', nye: true },
      { name: 'Puerto Plata', note: 'Dominican Republic' },
      { name: 'The Beach Club at Bimini', note: 'Virgin’s private beach club' },
      { name: 'Miami' },
    ],
    why: 'A quick, easy getaway that still gets you a real New Year’s Eve party at sea. Scarlet Lady turns into a floating Miami nightclub for the night. Great if you want to celebrate without taking a lot of time off.',
    perks: ['$200 Bar Tab when you book with me'],
  },
  {
    ship: 'Valiant Lady',
    title: 'Southern Caribbean New Year’s',
    nights: '7 nights',
    dates: 'Saturday, December 26, 2026 to Saturday, January 2, 2027',
    port: 'San Juan, Puerto Rico',
    price: '$4,184',
    perNight: 'about $598 a night',
    badges: [{ text: 'Most islands', amber: true }, { text: 'Leaves from San Juan' }],
    stops: [
      { name: 'San Juan' },
      { name: 'Philipsburg', note: 'St. Maarten' },
      { name: 'Fort-de-France', note: 'Martinique' },
      { name: 'Bridgetown', note: 'Barbados' },
      { name: 'Castries', note: 'St. Lucia' },
      { name: 'St. John’s', note: 'Antigua, New Year’s Eve', nye: true },
      { name: 'San Juan' },
    ],
    why: 'Five different islands in one week, and you ring in the new year in Antigua. San Juan is a fun place to fly into a day early, and the ship docks right by Old San Juan.',
    perks: ['$200 Bar Tab when you book with me'],
  },
  {
    ship: 'Brilliant Lady',
    title: 'Eastern Caribbean & Bimini New Year’s',
    nights: '10 nights',
    dates: 'Monday, December 28, 2026 to Thursday, January 7, 2027',
    port: 'Miami',
    price: '$4,852',
    perNight: 'about $485 a night',
    badges: [{ text: 'Extra $200 Sailor Loot', amber: true }, { text: 'Newest ship' }, { text: 'Longest trip' }],
    special: true,
    stops: [
      { name: 'Miami' },
      { name: 'Philipsburg', note: 'St. Maarten' },
      { name: 'Basseterre', note: 'St. Kitts and Nevis' },
      { name: 'Tortola', note: 'British Virgin Islands' },
      { name: 'St. John’s', note: 'Antigua' },
      { name: 'The Beach Club at Bimini', note: 'Virgin’s private beach club' },
      { name: 'Miami' },
    ],
    why: 'Virgin’s newest ship and her very first New Year’s sailing. Ten nights gives you real time to unwind, with four islands plus Bimini. This is the best value per night of the group, and it comes with my biggest bonus.',
    perks: ['$200 Bar Tab when you book with me', 'PLUS an extra $200 Sailor Loot (Essential fare or higher)'],
  },
]

// Sooner option, not New Year's
const soonerSailing: Sailing = {
  ship: 'Resilient Lady',
  title: 'Western Caribbean & Bimini Beach Club',
  nights: '6 nights',
  dates: 'Sunday, December 13 to Saturday, December 19, 2026',
  port: 'Miami',
  price: '$1,364',
  perNight: 'about $227 a night',
  badges: [{ text: 'Best price by far', amber: true }, { text: 'Sails in 11 days' }],
  special: true,
  stops: [
    { name: 'Miami' },
    { name: 'At sea' },
    { name: 'George Town', note: 'Grand Cayman' },
    { name: 'Ocho Rios', note: 'Jamaica' },
    { name: 'At sea' },
    { name: 'The Beach Club at Bimini', note: 'Virgin\u2019s private beach club' },
    { name: 'Miami' },
  ],
  why: 'If the trip matters more to you than the date, this one is hard to beat. Same Sea Terrace with the hammock, six nights, and a fraction of the New Year\u2019s price. You\u2019d be home in plenty of time for the holidays.',
  perks: ['$100 Sailor Loot when you book with me (Essential fare or higher)'],
}

// More Resilient Lady sailings with $100 Sailor Loot (Sea Terrace, Essential or higher)
const moreSailings = [
  { date: 'Sun, Jan 3, 2027', nights: '7', route: 'Eastern Caribbean & Bimini Beach Club' },
  { date: 'Sun, Jan 10, 2027', nights: '6', route: 'Western Caribbean & Bimini Beach Club' },
  { date: 'Sat, Jan 16, 2027', nights: '8', route: 'Western Caribbean & Bimini Beach Club' },
  { date: 'Sun, Jan 24, 2027', nights: '6', route: 'Eastern Caribbean Cruise' },
  { date: 'Sat, Jan 30, 2027', nights: '8', route: 'Eastern Caribbean & Bimini Beach Club' },
  { date: 'Sun, Feb 7, 2027', nights: '7', route: 'Western Caribbean & Bimini Beach Club' },
  { date: 'Sun, Feb 21, 2027', nights: '7', route: 'Western Caribbean & Bimini Beach Club' },
  { date: 'Sun, Feb 28, 2027', nights: '7', route: 'Western Caribbean & Bimini Beach Club' },
  { date: 'Sun, Mar 7, 2027', nights: '6', route: 'Western Caribbean & Bimini Beach Club' },
  { date: 'Sat, Mar 13, 2027', nights: '8', route: 'Western Caribbean & Bimini Beach Club' },
]

const quickLook = [
  { ship: 'Scarlet Lady', when: 'Dec 30 to Jan 4', from: 'Miami', nights: '5', price: '$4,143', night: '~$829', bonus: '$200 Bar Tab' },
  { ship: 'Valiant Lady', when: 'Dec 26 to Jan 2', from: 'San Juan', nights: '7', price: '$4,184', night: '~$598', bonus: '$200 Bar Tab' },
  { ship: 'Brilliant Lady', when: 'Dec 28 to Jan 7', from: 'Miami', nights: '10', price: '$4,852', night: '~$485', bonus: '$200 Bar Tab + $200 Sailor Loot', top: true },
]
// ===== END PRICES =====

const tips = [
  { icon: '💳', title: 'Paid in full at booking', text: 'These sailings are only a few weeks away, so Virgin asks for the full fare when you book instead of a deposit. I’ll give you the exact all-in number first.' },
  { icon: '🥂', title: 'What’s included', text: 'Every restaurant on board, WiFi, group fitness classes, soda, juice and drip coffee. Drinks come from your Bar Tab, and gratuities are a separate charge.' },
  { icon: '🛡️', title: 'Trip insurance', text: 'I recommend it on every trip, especially traveling solo. It covers things like illness, flight trouble and lost bags.' },
]

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  .mp-page{--blue:#007298;--red:#C8102E;--red-dark:#7f1d1d;--amber:#F59E0B;--amber-soft:#FEF3C7;--bg:#F9FAFB;--text:#1F2937;--soft:#6B7280;--line:#E5E7EB;--pink-soft:#FDECEF;font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.6;font-size:16px;min-height:100vh}
  .mp-page *{box-sizing:border-box}
  .mp-page h1,.mp-page h2,.mp-page h3,.mp-page h4,.mp-page p{margin:0}
  .mp-wrap{max-width:1040px;margin:0 auto;padding:0 20px}
  .mp-hero{background:linear-gradient(135deg,#7f1d1d 0%,#C8102E 55%,#e11d48 100%);color:#fff;padding:56px 0 72px;position:relative;overflow:hidden}
  .mp-hero::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:48px;background:var(--bg);clip-path:ellipse(70% 100% at 50% 100%)}
  .mp-confetti{position:absolute;inset:0;pointer-events:none;opacity:.35;background-image:radial-gradient(circle,#F59E0B 2px,transparent 2.5px),radial-gradient(circle,#fff 1.5px,transparent 2px);background-size:60px 60px,38px 38px;background-position:0 0,19px 25px}
  .mp-eyebrow{display:inline-block;background:var(--amber);color:#1F2937;font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase;padding:6px 12px;border-radius:999px;position:relative}
  .mp-hero h1{font-size:clamp(32px,5vw,48px);line-height:1.15;font-weight:800;margin:18px 0 12px;position:relative}
  .mp-hero p{font-size:18px;max-width:640px;opacity:.95;position:relative}
  .mp-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px;position:relative}
  .mp-fact{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);padding:8px 14px;border-radius:12px;font-size:14px;font-weight:600}
  .mp-section{padding:40px 0}
  .mp-page h2{font-size:clamp(24px,3.5vw,32px);font-weight:800;line-height:1.2;margin-bottom:8px}
  .mp-sub{color:var(--soft);font-size:16px;margin-bottom:24px !important;max-width:700px}
  .mp-note{background:#fff;border-radius:20px;padding:28px;box-shadow:0 4px 20px rgba(0,0,0,.05);border-left:6px solid var(--amber);margin-top:-30px;position:relative;z-index:2}
  .mp-note p+p{margin-top:10px}
  .mp-heads{background:var(--amber-soft);border:2px solid var(--amber);color:#78350F;border-radius:16px;padding:16px 20px;margin-top:24px;font-size:16px}
  .mp-heads b{color:#92400E}
  .mp-sig{font-weight:700;color:var(--red)}
  .mp-perks{display:grid;grid-template-columns:1fr 1fr;gap:18px}
  .mp-perk{background:#fff;border-radius:20px;padding:24px;box-shadow:0 4px 20px rgba(0,0,0,.05);border-top:6px solid var(--red)}
  .mp-perk.mp-gold{border-top-color:var(--amber);background:linear-gradient(180deg,#FFFBEB,#fff)}
  .mp-perk-amt{font-size:36px;font-weight:800;color:var(--red);line-height:1}
  .mp-perk.mp-gold .mp-perk-amt{color:#B45309}
  .mp-perk h3{font-size:18px;font-weight:800;margin:8px 0 6px}
  .mp-perk p{font-size:15px;color:var(--soft)}
  .mp-table-wrap{overflow-x:auto;background:#fff;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,.05)}
  .mp-table-wrap table{width:100%;border-collapse:collapse;min-width:680px}
  .mp-table-wrap th,.mp-table-wrap td{text-align:left;padding:14px 16px;border-bottom:1px solid var(--line);font-size:15px;vertical-align:top}
  .mp-table-wrap th{background:var(--red);color:#fff;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.04em}
  .mp-table-wrap tr:last-child td{border-bottom:none}
  .mp-price{font-weight:800;color:var(--red);white-space:nowrap}
  .mp-table-wrap tr.mp-top td{background:var(--amber-soft)}
  .mp-cards{display:grid;gap:24px}
  .mp-card{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.06);display:grid;grid-template-columns:260px 1fr}
  .mp-card.mp-special{box-shadow:0 0 0 3px var(--amber),0 8px 28px rgba(245,158,11,.25)}
  .mp-side{padding:26px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:18px;background:linear-gradient(160deg,#C8102E,#7f1d1d)}
  .mp-special .mp-side{background:linear-gradient(160deg,#B45309,#7f1d1d)}
  .mp-line{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;opacity:.9}
  .mp-ship{font-size:24px;font-weight:800;line-height:1.2;margin-top:4px}
  .mp-from,.mp-pp{font-size:13px;opacity:.9}
  .mp-was{font-size:15px;text-decoration:line-through;opacity:.7}
  .mp-big{font-size:36px;font-weight:800;line-height:1}
  .mp-body{padding:26px}
  .mp-badges{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
  .mp-badge{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:var(--pink-soft);color:var(--red-dark)}
  .mp-badge.mp-amber{background:var(--amber-soft);color:#92400E}
  .mp-body h3{font-size:20px;font-weight:800;margin-bottom:6px}
  .mp-dates{color:var(--soft);font-size:15px;margin-bottom:14px}
  .mp-route{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:16px}
  .mp-stop{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:6px 10px;font-size:14px;font-weight:600}
  .mp-stop small{display:block;font-weight:500;color:var(--soft);font-size:12px}
  .mp-stop.mp-nye{border-color:var(--amber);background:var(--amber-soft)}
  .mp-arrow{color:var(--soft)}
  .mp-why{font-size:15px}
  .mp-why strong{color:var(--red)}
  .mp-perklist{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
  .mp-pchip{border:1px solid var(--line);border-radius:12px;padding:8px 12px;font-size:14px;font-weight:700;background:#fff}
  .mp-pchip.mp-gold{border-color:var(--amber);background:var(--amber-soft);color:#92400E}
  .mp-legend{font-size:13px;color:var(--soft);margin-top:14px !important}
  .mp-legend span{background:var(--amber-soft);border:1px solid var(--amber);padding:1px 8px;border-radius:6px;font-weight:600;color:#92400E}
  .mp-later{background:linear-gradient(135deg,#1F2937,#7f1d1d);color:#fff;border-radius:24px;padding:32px 28px}
  .mp-later h2{color:#fff}
  .mp-later p{opacity:.95}
  .mp-later-tag{display:inline-block;background:var(--amber);color:#1F2937;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.06em;padding:5px 10px;border-radius:999px;margin-bottom:12px}
  .mp-later-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0}
  .mp-later-box{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:14px;font-size:14px}
  .mp-later-box b{display:block;font-size:16px;margin-bottom:4px}
  .mp-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  .mp-tip{background:#fff;border-radius:16px;padding:22px;box-shadow:0 4px 20px rgba(0,0,0,.05)}
  .mp-tip-ico{font-size:26px}
  .mp-tip h4{font-size:17px;font-weight:700;margin:8px 0 6px}
  .mp-tip p{font-size:15px;color:var(--soft)}
  .mp-cta{background:var(--red);color:#fff;border-radius:24px;padding:40px 28px;text-align:center}
  .mp-cta h2{color:#fff}
  .mp-cta p{opacity:.95;max-width:620px;margin:0 auto 22px}
  .mp-btns{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
  .mp-btn{display:inline-block;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:12px;font-size:16px}
  .mp-btn-amber{background:var(--amber);color:#1F2937}
  .mp-btn-ghost{border:2px solid rgba(255,255,255,.7);color:#fff}
  .mp-contact-text{margin-top:16px !important;font-size:14px}
  .mp-fine{font-size:13px;color:var(--soft);margin-top:24px !important}
  @media (max-width:760px){.mp-card{grid-template-columns:1fr}.mp-grid3,.mp-perks,.mp-later-grid{grid-template-columns:1fr}}
  @media (max-width:640px){
    .mp-wrap{padding:0 14px}
    .mp-hero{padding:36px 0 60px}
    .mp-hero p{font-size:16px}
    .mp-facts{gap:8px;margin-top:18px}
    .mp-fact{font-size:13px;padding:6px 10px}
    .mp-note{padding:20px;margin-top:-26px}
    .mp-heads{padding:14px 16px;font-size:15px}
    .mp-section{padding:28px 0}
    .mp-sub{font-size:15px;margin-bottom:18px !important}
    .mp-perk{padding:20px}
    .mp-perk-amt{font-size:30px}
    .mp-side{padding:20px;flex-direction:row;align-items:flex-end;flex-wrap:wrap;gap:12px}
    .mp-ship{font-size:22px}
    .mp-big{font-size:30px}
    .mp-body{padding:20px}
    .mp-body h3{font-size:18px}
    .mp-dates{font-size:14px}
    .mp-route{gap:4px}
    .mp-stop{font-size:13px;padding:5px 8px}
    .mp-pchip{font-size:13px;width:100%}
    .mp-later{padding:24px 18px;border-radius:20px}
    .mp-tip{padding:18px}
    .mp-cta{padding:28px 18px;border-radius:20px}
    .mp-btns{flex-direction:column}
    .mp-btn{width:100%;text-align:center}
    .mp-table-wrap{overflow:visible;background:transparent;box-shadow:none;border-radius:0}
    .mp-table-wrap table{min-width:0}
    .mp-table-wrap thead{display:none}
    .mp-table-wrap tbody,.mp-table-wrap tr,.mp-table-wrap td{display:block;width:100%}
    .mp-table-wrap tr{background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);margin-bottom:12px;overflow:hidden}
    .mp-table-wrap tr.mp-top{background:var(--amber-soft);box-shadow:0 0 0 2px var(--amber)}
    .mp-table-wrap tr.mp-top td{background:transparent}
    .mp-table-wrap td{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:10px 16px;text-align:right;font-size:15px}
    .mp-table-wrap td::before{content:attr(data-label);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--soft);text-align:left;flex-shrink:0}
    .mp-table-wrap tr td:last-child{border-bottom:none}
    .mp-table-wrap td:first-child{background:var(--red);color:#fff}
    .mp-table-wrap td:first-child::before{color:rgba(255,255,255,.8)}
    .mp-table-wrap tr.mp-top td:first-child{background:#B45309}
    .mp-compact tr{padding:12px 16px;margin-bottom:10px}
    .mp-compact td,.mp-compact td:first-child{display:inline;width:auto;padding:0;border:none;background:transparent;color:var(--text);text-align:left;font-size:14px}
    .mp-compact td::before,.mp-compact td:first-child::before{content:none}
    .mp-compact td:first-child{display:block;font-size:16px;color:var(--red)}
    .mp-compact td:nth-child(2)::after{content:" nights · "}
    .mp-compact td:nth-child(4){display:block;margin-top:4px}
  }
`

function SailingCard({ s }: { s: Sailing }) {
  return (
    <article className={s.special ? 'mp-card mp-special' : 'mp-card'}>
      <div className="mp-side">
        <div>
          <div className="mp-line">Virgin Voyages</div>
          <div className="mp-ship">{s.ship}</div>
          <div className="mp-pp" style={{ marginTop: 6 }}>{s.nights} from {s.port}</div>
        </div>
        <div>
          <div className="mp-from">Your solo price, Essential fare</div>
          <div className="mp-big">{s.price}</div>
          <div className="mp-pp" style={{ marginTop: 4 }}>{s.perNight}</div>
        </div>
      </div>
      <div className="mp-body">
        <div className="mp-badges">
          {s.badges.map((b) => (
            <span key={b.text} className={b.amber ? 'mp-badge mp-amber' : 'mp-badge'}>{b.text}</span>
          ))}
        </div>
        <h3>{s.title}</h3>
        <div className="mp-dates">{s.dates}</div>
        <div className="mp-route">
          {s.stops.map((stop, i) => (
            <span key={`${stop.name}-${i}`} style={{ display: 'contents' }}>
              {i > 0 && <span className="mp-arrow">→</span>}
              <span className={stop.nye ? 'mp-stop mp-nye' : 'mp-stop'}>
                {stop.name}
                {stop.note && <small>{stop.note}</small>}
              </span>
            </span>
          ))}
        </div>
        <p className="mp-why"><strong>Why it's on the list:</strong> {s.why}</p>
        <div className="mp-perklist">
          {s.perks.map((p, i) => (
            <div key={p} className={i > 0 ? 'mp-pchip mp-gold' : 'mp-pchip'}>🎁 {p}</div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function MissPrincessPage() {
  useEffect(() => {
    document.title = 'Your New Year’s Virgin Voyage | Happy Detour Travel'
    // Private client page, keep it out of search results
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => {
      document.head.removeChild(meta)
    }
  }, [])

  return (
    <div className="mp-page">
      <style>{css}</style>

      <header className="mp-hero">
        <div className="mp-confetti" />
        <div className="mp-wrap">
          <span className="mp-eyebrow">Hand picked for Miss Princess 👑</span>
          <h1>Ring in 2027 on Your Sea Terrace</h1>
          <p>Three Virgin Voyages New Year's sailings with a balcony and red hammock, plus one very special option if you're open to waiting a year.</p>
          <div className="mp-facts">
            <div className="mp-fact">👑 Solo sailor</div>
            <div className="mp-fact">🛏️ Sea Terrace with hammock</div>
            <div className="mp-fact">🎆 New Year's Eve at sea</div>
            <div className="mp-fact">🎁 Bonus perks from me on every sailing</div>
          </div>
        </div>
      </header>

      <main className="mp-wrap">
        <div className="mp-note">
          <p>Hi Miss Princess! Thank you so much for thinking of me. It really means a lot.</p>
          <p>I'm so glad you're still making this solo trip happen, and New Year's Eve on Virgin is a great way to do it. I pulled every New Year's sailing that still has Sea Terrace cabins, and I added a little something extra from me on each one.</p>
          <p>Take a look, see what feels right, and text me with any questions.</p>
          <p className="mp-sig">Eric, Happy Detour Travel</p>
        </div>

        <div className="mp-heads">
          <b>⏳ A quick heads up:</b> Sea Terrace cabins on these New Year's sailings are almost gone. A couple of categories have already sold out, so if one of these feels right, I'd act soon and let me know so we can grab your cabin.
        </div>

        <section className="mp-section">
          <h2>My gift to you when you book with me</h2>
          <p className="mp-sub">On top of whatever Virgin is offering, here's what I'm adding.</p>
          <div className="mp-perks">
            <div className="mp-perk">
              <div className="mp-perk-amt">$200</div>
              <h3>Bar Tab on every New Year's sailing</h3>
              <p>Cheers to the new year. Use it for cocktails, Champagne at midnight, or anything at the bars on board.</p>
            </div>
            <div className="mp-perk mp-gold">
              <div className="mp-perk-amt">+$200</div>
              <h3>Extra Sailor Loot on Brilliant Lady, Dec 28</h3>
              <p>Book the 10 night Brilliant Lady sailing on an Essential fare or higher and I'll add $200 in Sailor Loot. Use it in the shops on board, or for drinks once your Bar Tab runs out.</p>
            </div>
          </div>
        </section>

        <section className="mp-section" style={{ paddingTop: 0 }}>
          <h2>Quick look</h2>
          <p className="mp-sub">Your solo price for a forward or aft Sea Terrace on the Essential fare, the one I recommend. It lets you cancel for a cruise credit, and dining reservations open 45 days out.</p>
          <div className="mp-table-wrap">
            <table>
              <thead>
                <tr><th>Ship</th><th>Dates</th><th>From</th><th>Nights</th><th>Your price</th><th>Per night</th><th>My bonus</th></tr>
              </thead>
              <tbody>
                {quickLook.map((row) => (
                  <tr key={row.ship} className={row.top ? 'mp-top' : undefined}>
                    <td data-label="Ship"><b>{row.ship}</b></td>
                    <td data-label="Dates">{row.when}</td>
                    <td data-label="From">{row.from}</td>
                    <td data-label="Nights">{row.nights}</td>
                    <td data-label="Your price"><span className="mp-price">{row.price}</span></td>
                    <td data-label="Per night">{row.night}</td>
                    <td data-label="My bonus">{row.bonus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mp-section" style={{ paddingTop: 0 }}>
          <h2>A closer look at each one</h2>
          <p className="mp-sub">Where you'll go, and who each sailing is a good fit for.</p>
          <div className="mp-cards">
            {sailings.map((s) => <SailingCard key={s.ship} s={s} />)}
          </div>
          <p className="mp-legend"><span>Highlighted stops</span> show where you'll be at midnight on New Year's Eve, when listed.</p>
        </section>

        <section className="mp-section" style={{ paddingTop: 0 }}>
          <h2>Want to go sooner for a lot less?</h2>
          <p className="mp-sub">Not New Year's, but too good not to share. Your solo price for a forward or aft Sea Terrace on the Essential fare.</p>
          <div className="mp-cards">
            <SailingCard s={soonerSailing} />
          </div>
        </section>

        <section className="mp-section" style={{ paddingTop: 0 }}>
          <h2>More dates on Resilient Lady</h2>
          <p className="mp-sub">Prefer the new year itself, or a little later? Every one of these sails round trip from Miami, and each comes with $100 Sailor Loot from me when you book a Sea Terrace on the Essential fare or higher. Text me a date and I'll pull your solo price.</p>
          <div className="mp-table-wrap mp-compact">
            <table>
              <thead>
                <tr><th>Sails</th><th>Nights</th><th>Sailing</th><th>My bonus</th></tr>
              </thead>
              <tbody>
                {moreSailings.map((row) => (
                  <tr key={row.date}>
                    <td data-label="Sails"><b>{row.date}</b></td>
                    <td data-label="Nights">{row.nights}</td>
                    <td data-label="Sailing">{row.route}</td>
                    <td data-label="My bonus"><span className="mp-price">$100 Sailor Loot</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mp-section" style={{ paddingTop: 0 }}>
          <div className="mp-later">
            <span className="mp-later-tag">Open to later dates?</span>
            <h2>Two midnights, one New Year's Eve</h2>
            <p>Valiant Lady has a one of a kind sailing to welcome 2028. As the ship sails west into Central Time, the clocks go back an hour, so you get to count down to midnight twice. Music, DJs, live bands, Champagne, specialty cocktails and special menus all night long.</p>
            <div className="mp-later-grid">
              <div className="mp-later-box"><b>Valiant Lady</b>4 nights round trip from Miami</div>
              <div className="mp-later-box"><b>Dec 30, 2027 to Jan 3, 2028</b>Welcoming in 2028</div>
              <div className="mp-later-box"><b>Key West + Bimini</b>Plus The Beach Club at Bimini</div>
            </div>
            <p>Since it's a year away, you'd only need a deposit to hold your Sea Terrace, and you'd still get my $200 Bar Tab. Text me and I'll pull current pricing for you.</p>
          </div>
        </section>

        <section className="mp-section" style={{ paddingTop: 0 }}>
          <h2>Good to know</h2>
          <p className="mp-sub">A few things to keep in mind as you compare.</p>
          <div className="mp-grid3">
            {tips.map((t) => (
              <div key={t.title} className="mp-tip">
                <div className="mp-tip-ico">{t.icon}</div>
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mp-section">
          <div className="mp-cta">
            <h2>Which one feels like your celebration?</h2>
            <p>Just text me your favorite. Sea Terrace cabins for New Year's go fast, so I'll check live availability right away, and we'll talk through everything before anything is confirmed so there are no surprises.</p>
            <div className="mp-btns">
              <a className="mp-btn mp-btn-amber" href={TEXT_LINK}>Text Eric</a>
              <a className="mp-btn mp-btn-ghost" href={EMAIL_LINK}>Email Eric</a>
            </div>
            <p className="mp-contact-text">Text: 630-823-1253 · Email: eric@happydetour.com</p>
          </div>
          <p className="mp-fine">Prices shown are solo Essential fares for a forward or aft Sea Terrace, checked with Virgin Voyages on December 2, 2026. Central Sea Terraces run about $50 more. Prices and availability change daily and are not guaranteed. Gratuities are a separate charge, and your final total will be confirmed with you before booking. The $200 Bar Tab applies to Sea Terrace or higher. The extra $200 Sailor Loot applies only to the December 28, 2026 Brilliant Lady sailing booked on an Essential or Premium fare. The $100 Sailor Loot applies only to the Resilient Lady sailings listed on this page, for a Sea Terrace or higher booked on an Essential or Premium fare. Itineraries can change.</p>
        </section>
      </main>
    </div>
  )
}
