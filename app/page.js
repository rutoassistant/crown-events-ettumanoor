import Nav from "../components/Nav";
import Reveal from "../components/Reveal";
import Testimonials from "../components/Testimonials";
import Photo, { Img } from "../components/Photo";
import Icon from "../components/Icon";

const IMG = "/img";
const heroImg = `${IMG}/hero.jpg`;

const CATS = [
  {
    kicker: "Intimate Celebrations",
    title: "An experience to remember",
    body: "Celebrate your love in a warm, personal setting with only your closest family and friends. We craft cozy, elegant moments that feel entirely yours — every detail planned so the day feels unhurried.",
    img: `${IMG}/intimate.jpg`,
    grad: "photo--rust photo--grade",
  },
  {
    kicker: "Cultural Weddings",
    title: "Timeless traditions, expertly planned",
    body: "Bring your time-honoured rituals and rich cultural traditions to life, balanced with current trends — grace and grandeur at every step. Each ceremony flows naturally for families and guests.",
    img: `${IMG}/cultural.jpg`,
    grad: "photo--camel",
  },
  {
    kicker: "Destination Weddings",
    title: "Forget venues. Think destinations.",
    body: "Let your wedding day be an unforgettable getaway. From travel logistics to exquisite styling, we plan every detail so the focus stays on enjoying the celebration — not managing it.",
    img: `${IMG}/destination.jpg`,
    grad: "photo photo--grade",
  },
  {
    kicker: "Traditional Weddings",
    title: "Rooted in ritual, rich in meaning",
    body: "From the auspicious muhurtham to the final send-off, we plan every traditional rite with care and reverence. Your family's customs and heritage stay at the heart of the celebration — beautifully staged and flawlessly coordinated.",
    img: `${IMG}/traditional.jpg`,
    grad: "photo--ink",
  },
];

const STEPS = ["Requirement Mapping", "Planning", "Designing", "Budget Setting", "Event Execution"];

const SERVICES = [
  { t: "Invitations", d: "Designing the beginning of the story", icon: "envelope" },
  { t: "Event Planning & Design", d: "Shaping the celebration from concept to execution", icon: "compass" },
  { t: "Venue & Décor", d: "Spaces styled with purpose", icon: "gem" },
  { t: "Logistics & Hospitality", d: "Seamless guest flow and coordination", icon: "route" },
  { t: "Catering & Service", d: "Refined dining experiences", icon: "cup" },
  { t: "Sound & Lighting", d: "Mood-setting soundscapes and light", icon: "speaker" },
  { t: "Experiences", d: "Interactive, artist-led performances", icon: "sparkle" },
  { t: "Photography", d: "The day as it unfolds", icon: "camera" },
];

const TEAM = [
  [`${IMG}/team1.jpg`, "photo"],
  [`${IMG}/team2.jpg`, "photo--rust photo--grade"],
  [`${IMG}/team3.jpg`, "photo--camel"],
  [`${IMG}/team4.jpg`, "photo--ink"],
  [`${IMG}/stage.jpg`, "photo--camel"],
];

const FAQS = [
  ["We don't live nearby. Can you plan everything remotely?", "Yes — most of our celebrations are planned virtually. We hold video meetings to walk through details and present you with the designs, so your event stays stress-free no matter where you are."],
  ["Can you help us track and manage our event budget?", "We provide a detailed breakdown of every line item, helping you make informed decisions and adjust estimates as needed. Everything is kept on schedule and within your agreed budget."],
  ["Can you recreate a look we found on Pinterest or Instagram?", "Of course. Share your pins or mood boards and we will bring them to life while making sure they are realistic for your venue and budget."],
  ["Can you handle custom menus or dietary requests?", "We collaborate with our catering partners to create custom menus — vegan, gluten-free, or a blend of regional cuisines."],
  ["Can you blend two cultures or faiths in one event?", "Yes. We plan multicultural and interfaith celebrations, customising the ceremonies to honour both sides beautifully."],
];

const IG_HANDLE = "crown_events_ettumanoor";
const IG_PROFILE = `https://www.instagram.com/${IG_HANDLE}`;
const IG_FEED = [
  "Dg-Dj32N-IS",
  "Dgur4h6H1VN",
  "DgurVD2Jfg4",
  "Dguq8JUp2l1",
  "Dguq3QgJllL",
  "DguqxjvJCy-",
  "DguqeHzn-hz",
  "Dgupxcun52T",
  "DgNm1jPNPJS",
].map((slug, i) => ({
  img: `${IMG}/ig/ig${i + 1}.jpg`,
  url: `https://www.instagram.com/p/${slug}/`,
}));

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="hero__bg">
          <Img src={heroImg} alt="Crown Events wedding stage" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
        </div>
        <div className="hero__tint" aria-hidden="true"></div>
        <div className="hero__inner">
          <p className="eyebrow">Weddings & Events in Ettumanoor, Kottayam — Planned With Love</p>
          <h1 className="display">
            Why <span className="lm">settle</span> for <span className="lm">ordinary</span>, when it{" "}
            <span className="uc">can be unforgettable</span>?
          </h1>
          <a className="btn" href="#contact">Begin Your Story</a>
        </div>
        <span className="hero__scroll">Scroll</span>
      </section>

      {/* STATS */}
      <section className="stats" aria-label="By the numbers">
        <div className="stats__grid">
          {[["400+", "Celebrations", "sparkle"], ["4.9/5", "Client Rating", "star"], ["12+", "Years of Craft", "clock"], ["25+", "Specialists", "users"]].map(([n, l, ic]) => (
            <div className="stats__item" key={l}>
              <div className="stats__numrow">
                <span className="stats__num">{n}</span>
                <Icon name={ic} className="stats__icon" size={18} />
              </div>
              <div className="stats__label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / CATEGORIES */}
      <section id="about" className="section">
        <Reveal className="shead">
          <p className="eyebrow">More Than a Moment</p>
          <h2 className="display">
            <span className="lm">A memory</span> <span className="uc">etched</span> <span className="lm">forever</span>
          </h2>
          <p className="lede center" style={{ margin: "1.4rem auto 0" }}>
            We turn your once-in-a-lifetime moment into a celebration where every part of the journey
            feels meaningful, calm, and deeply personal — remembered not just by you, but by everyone
            who shares it with you.
          </p>
        </Reveal>

        <div id="experiences">
          {CATS.map((c, i) => (
            <Reveal key={c.kicker} className={`cat ${i % 2 === 1 ? "cat--rev" : ""}`}>
              <div className="cat__media">
                <Photo src={c.img} alt={c.kicker} grad={c.grad} className="ar-45" />
              </div>
              <div>
                <p className="cat__kicker">{c.kicker}</p>
                <h3 className="display">{c.title}</h3>
                <p>{c.body}</p>
                <a className="linkline" href="#contact">Begin Your Story</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section process">
        <Reveal className="shead">
          <p className="eyebrow">The Journey</p>
          <h2 className="display">
            <span className="lm">How the experience</span> <span className="uc">comes together</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="process__ring">
            {STEPS.map((s, i) => (
              <div style={{ display: "contents" }} key={s}>
                {i > 0 && (
                  <span className="arrow" aria-hidden="true">
                    <Icon name="arrow" size={20} />
                  </span>
                )}
                <div className="step">
                  <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="step__label">{s}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="section">
        <Reveal className="shead">
          <p className="eyebrow">Capabilities</p>
          <h2 className="display">
            <span className="uc">What we create</span>
          </h2>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map((s) => (
            <div className="svc" key={s.t}>
              <div className="svc__title">
                <Icon name={s.icon} className="svc__icon" size={22} />
                <h3 className="display">{s.t}</h3>
              </div>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section id="journal" className="section">
        <Reveal className="team__intro">
          <div>
            <p className="eyebrow">Meet the Team</p>
            <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.6vw,3rem)" }}>
              <span className="lm">The people behind</span> the <span className="uc">moments</span>
            </h2>
            <p className="lede">
              Our team of 25+ event specialists brings over 12 years of experience in designing,
              planning, and executing memorable celebrations.
            </p>
          </div>
          <div className="gallery" style={{ margin: 0 }}>
            {TEAM.map(([src, g], i) => (
              <Photo key={i} src={src} alt="Event moment" grad={g} className="ar-34" />
            ))}
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testi">
        <Reveal className="shead">
          <p className="eyebrow">Kind Words</p>
          <h2 className="display">
            <span className="uc">Every word.</span> <span className="lm">A reflection of beautiful memories</span>
          </h2>
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="section">
        <Reveal className="shead">
          <p className="eyebrow">Answers</p>
          <h2 className="display">
            <span className="lm">Your what-ifs,</span> <span className="uc">answered</span>
          </h2>
        </Reveal>
        <Reveal className="faq wrap--narrow" style={{ maxWidth: "52rem", margin: "0 auto" }}>
          <div className="faq">
            {FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<span className="plus" aria-hidden="true">+</span></summary>
                <p className="ans">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {/* INSTAGRAM LIVE FEED */}
      <section id="instagram" className="section ig-feed">
        <Reveal className="shead">
          <p className="eyebrow">Live From The Floor</p>
          <h2 className="display">
            <span className="lm">Straight from</span> <span className="uc">our feed</span>
          </h2>
          <div className="ig-handle-row">
            <span className="ig-live">
              <span className="ig-live__dot" aria-hidden="true"></span> Live
            </span>
            <a className="ig-handle" href={IG_PROFILE} target="_blank" rel="noopener noreferrer">@{IG_HANDLE}</a>
            <a className="btn ig-follow" href={IG_PROFILE} target="_blank" rel="noopener noreferrer">Follow</a>
          </div>
        </Reveal>
        <Reveal>
          <div className="ig-grid">
            {IG_FEED.map((p, i) => (
              <a key={i} className="ig-tile" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Crown Events post ${i + 1} on Instagram`}>
                <Img src={p.img} alt="Crown Events Instagram post" loading="lazy" />
                <span className="ig-tile__ov">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                  </svg>
                  <span className="ig-tile__more">View post</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section id="contact" className="section cta">
        <Reveal>
          <p className="eyebrow">Ready When You Are</p>
          <h2 className="display">
            <span className="lm">Let us make your moment</span> <span className="uc">unforgettable</span>
          </h2>
          <a className="btn" href="https://www.instagram.com/crown_events_ettumanoor" target="_blank" rel="noopener noreferrer">Begin Your Story</a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__grid">
          <div className="footer__brand">
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <img
                src={`${process.env.NEXT_PUBLIC_BASE ?? ""}/img/logo.jpg`}
                alt="Crown Events logo"
                style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }}
              />
              <div className="nav__word" style={{ color: "var(--ivory)" }}>
                crown<span className="dot" style={{ position: "absolute", top: "-0.42em", left: "50%", transform: "translateX(-50%)", width: "0.34em", height: "0.34em", borderRadius: "50%", background: "var(--red)" }}></span>
              </div>
            </div>
            <p style={{ fontSize: "0.8rem", opacity: 0.6, marginTop: "0.6rem" }}>
              Weddings & events in Ettumanoor, Kottayam — crafted with love.
            </p>
          </div>
          <div>
            <h6>Contact</h6>
            <ul>
              <li><a href="https://www.instagram.com/crown_events_ettumanoor" target="_blank" rel="noopener noreferrer">DM us on Instagram</a></li>
              <li><a href="https://www.instagram.com/crown_events_ettumanoor" target="_blank" rel="noopener noreferrer">@crown_events_ettumanoor</a></li>
            </ul>
          </div>
          <div>
            <h6>Studio</h6>
            <p style={{ fontSize: "0.8rem", opacity: 0.6, margin: 0 }}>
              Ettumanoor, Kottayam<br />Kerala, India
            </p>
          </div>
          <div>
            <h6>Quick Links</h6>
            <ul>
              <li><a href="#about"><Icon name="arrow" className="footer__linkicon" size={13} />About</a></li>
              <li><a href="#experiences"><Icon name="arrow" className="footer__linkicon" size={13} />Experiences</a></li>
              <li><a href="#process"><Icon name="arrow" className="footer__linkicon" size={13} />Process</a></li>
              <li><a href="#journal"><Icon name="arrow" className="footer__linkicon" size={13} />Journal</a></li>
              <li><a href="#instagram"><Icon name="arrow" className="footer__linkicon" size={13} />Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bar">© 2026 Crown Events, Ettumanoor.</div>
      </footer>
    </main>
  );
}
