import { useState } from "react"
import { Link } from "react-router-dom"
import styles from "./LandingPage.module.css"

const FACEBOOK_URL = "#" // replace later
const TELEGRAM_URL = "#" // replace later

const features = [
  {
    icon: "✦",
    title: "Beautifully Crafted",
    desc: "Elegant designs tailored for weddings, engagements, and all your special moments.",
  },
  {
    icon: "✉",
    title: "Share by Link",
    desc: "Send a single link via Telegram, Facebook, or WhatsApp — no app download needed.",
  },
  {
    icon: "✓",
    title: "RSVP Tracking",
    desc: "See who's attending in real time. Responses collected automatically to your dashboard.",
  },
  {
    icon: "♪",
    title: "Music & Animation",
    desc: "Set the mood with background music and smooth opening animations guests will love.",
  },
]

const steps = [
  {
    num: "01",
    title: "Contact Us",
    desc: "Reach out via Facebook or Telegram. Tell us your event details and style preference.",
  },
  {
    num: "02",
    title: "We Design It",
    desc: "Our team crafts a personalised digital invitation with your photos, details, and guest list.",
  },
  {
    num: "03",
    title: "Share & Celebrate",
    desc: "Receive your invitation link. Share it with guests and track RSVPs in real time.",
  },
]

const testimonials = [
  {
    name: "Sreymom & Dara",
    text: "The invitation was absolutely stunning. All our guests loved the design and the RSVP feature made planning so much easier.",
    event: "Wedding · Phnom Penh",
  },
  {
    name: "Channary K.",
    text: "So professional and beautiful. We shared it on Telegram and got 120+ RSVPs within two days!",
    event: "Engagement · Siem Reap",
  },
  {
    name: "Bopha & Visal",
    text: "Worth every penny. The team was responsive and delivered the invitation faster than expected.",
    event: "Wedding · Battambang",
  },
]

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className={styles.page}>
      {/* ── Navbar ── */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>Sokha Digital Solution</span>

          <div
            className={`${styles.navLinks} ${menuOpen ? styles.navOpen : ""}`}
          >
            <a
              href="#features"
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#how"
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              How it works
            </a>
            <Link
              to="/invite?guest=Demo"
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              Demo
            </Link>
            <a
              href="#contact"
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </div>

          <Link to="/invite?guest=Demo" className={styles.navCta}>
            See Demo
          </Link>

          <button
            className={styles.burger}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroGradient} />
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <div className={styles.heroBadge}>Digital Wedding Invitations</div>
            <h1 className={styles.heroTitle}>
              Invitations as beautiful as your
              <br />
              <span className={styles.heroAccent}>love story</span>
            </h1>
            <p className={styles.heroSub}>
              Send one link. Let guests RSVP instantly.
              <br />
              We handle the design — you handle the celebration.
            </p>
          </div>

          <div className={styles.heroMockup}>
            <div className={styles.mockupPhone}>
              <div className={styles.mockupScreen}>
                <img src="/images/cover2.gif" alt="Invitation preview" className={styles.mockupImg} />
              </div>
            </div>
            <div className={styles.mockupGlow} />
          </div>

          <div className={styles.heroBtns}>
            <a href="#contact" className={styles.heroBtn}>
              Get Your Invitation
            </a>
            <Link to="/invite?guest=Demo" className={styles.heroBtnOutline}>
              View Demo
            </Link>
          </div>
        </div>

        <div className={styles.heroWave}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
              fill="#faf9f7"
            />
          </svg>
        </div>
      </section>

      {/* ── Features ── */}
      <section className={styles.features} id="features">
        <div className={styles.sectionWrap}>
          <p className={styles.sectionLabel}>Why choose us</p>
          <h2 className={styles.sectionTitle}>
            Everything you need for the perfect invitation
          </h2>
          <div className={styles.featureGrid}>
            {features.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className={styles.how} id="how">
        <div className={styles.howGradient} />
        <div className={styles.sectionWrap}>
          <p className={styles.sectionLabelLight}>Simple process</p>
          <h2 className={styles.sectionTitleLight}>Ready in 3 easy steps</h2>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={s.num} className={styles.step}>
                <div className={styles.stepNum}>{s.num}</div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className={styles.stepArrow}>→</div>
                )}
              </div>
            ))}
          </div>
          <div className={styles.howCta}>
            <a href="#contact" className={styles.heroBtn}>
              Start Now
            </a>
          </div>
        </div>
      </section>

      {/* ── Demo Preview ── */}
      <section className={styles.preview}>
        <div className={styles.sectionWrap}>
          <p className={styles.sectionLabel}>See it in action</p>
          <h2 className={styles.sectionTitle}>
            A real invitation — just for you
          </h2>
          <p className={styles.previewSub}>
            Click the demo to experience exactly what your guests will see — the
            opening animation, music, photo gallery, and RSVP form.
          </p>
          <Link to="/invite?guest=Demo" className={styles.demoCard}>
            <div className={styles.demoCardInner}>
              <div className={styles.demoLabel}>Live Demo</div>
              <div className={styles.demoNames}>Sokha & Dara</div>
              <div className={styles.demoDate}>
                December 12, 2025 · Phnom Penh
              </div>
              <div className={styles.demoOpen}>Tap to Open Invitation →</div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.testimonials}>
        <div className={styles.sectionWrap}>
          <p className={styles.sectionLabel}>Happy couples</p>
          <h2 className={styles.sectionTitle}>Real couples, real love</h2>
          <div className={styles.reviewGrid}>
            {testimonials.map((t) => (
              <div key={t.name} className={styles.reviewCard}>
                <div className={styles.reviewStars}>★★★★★</div>
                <p className={styles.reviewText}>"{t.text}"</p>
                <div className={styles.reviewAuthor}>
                  <strong>{t.name}</strong>
                  <span>{t.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className={styles.contact} id="contact">
        <div className={styles.contactGradient} />
        <div className={styles.sectionWrap}>
          <p className={styles.sectionLabelLight}>Get in touch</p>
          <h2 className={styles.sectionTitleLight}>
            Ready to create your invitation?
          </h2>
          <p className={styles.contactSub}>
            Contact us on your preferred platform. We typically respond within a
            few hours.
          </p>
          <div className={styles.contactBtns}>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              className={styles.contactBtnFb}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
              </svg>
              Message on Facebook
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className={styles.contactBtnTg}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z" />
              </svg>
              Message on Telegram
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerLogo}>Sovannaphum</span>
          <span className={styles.footerCopy}>
            © 2025 · Digital Wedding Invitations
          </span>
        </div>
      </footer>
    </div>
  )
}
