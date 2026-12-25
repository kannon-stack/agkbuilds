import { ArrowRight, Bot, Check, Cpu, Globe, GraduationCap, HardDrive, Lock, Mail, Phone, SlidersHorizontal, Workflow, Wrench } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/phone";
import { AsciiEye, AsciiFlames, AsciiLogo, HatchBars, RuleLine, SparkleDivider } from "@/components/Ascii";
import { QuoteForm } from "@/components/QuoteForm";
import { CONTACT_EMAIL, LESSONS_NEED, NEED_EVENT } from "@/lib/quote";
import { BASE_FLAMES, HERO_FLAMES } from "@/lib/asciiArt";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#ai", label: "AI help" },
  { href: "#builds", label: "Builds" },
  { href: "#work", label: "Recent work" },
  { href: "#process", label: "Process" },
  { href: "#community", label: "Community" },
];

const facts = [
  { label: "Local", text: "Based in San Antonio, Texas." },
  { label: "Diagnosis first", text: "You hear what is wrong before anything is fixed." },
  { label: "Clear quotes", text: "You approve the price before work starts." },
  { label: "Your data stays yours", text: "Files are handled with care and returned to you." },
];

const services = [
  { icon: Wrench, title: "Computer repair", text: "Laptops and desktops that will not boot, run slow, overheat, or have failing parts. Diagnosed first, fixed once." },
  { icon: Cpu, title: "Custom PC builds", text: "Gaming, creative, and home-office machines chosen for your budget, built clean, and tested before handoff." },
  { icon: HardDrive, title: "Data recovery", text: "Files back from failing, damaged, or unreadable drives. If a drive is clicking or not showing up, stop using it and get in touch." },
  { icon: Lock, title: "Locked out?", text: "We help you get back into your own computer, where it can be done without losing your files. Proof of ownership required." },
  { icon: Globe, title: "Websites", text: "Clean, fast sites for small businesses: one clear page that explains what you do and how to reach you." },
  { icon: SlidersHorizontal, title: "Cleanup and upgrades", text: "Slow or cluttered machines cleaned up, plus SSD and RAM upgrades and new-PC setup with your files moved over." },
];

const aiServices = [
  { icon: Workflow, title: "Automations for your business", text: "Repeat jobs like sorting email, following up with customers, or moving information between apps, set up to run on their own. You approve the plan before anything is set up." },
  { icon: Bot, title: "AI tools and agents, set up for you", text: "Help picking the right AI tools and agents for your business, then setting them up to fit the way you already work." },
  { icon: GraduationCap, title: "One-on-one AI lessons", text: "Learn to use AI for your business, and build your first website, one on one and at your own pace. Plain explanations, no hype." },
];

const lessonSteps = [
  { title: "Free 20-minute call", text: "We talk about what you run or want to start, and whether lessons fit. No cost, no obligation." },
  { title: "First session · $40", text: "60 minutes. You do the typing and leave with something you made." },
  { title: "4-session website pack · $150", text: "Your website, live under your own accounts, and you know how to change it." },
];

const buildTypes = [
  "Gaming rigs",
  "Creative and workstation machines",
  "Home and office computers",
  "Upgrades to a PC you already own",
];

const steps = [
  { title: "Tell us what is wrong", text: "Send the quote form or an email with the device and the problem. Photos of error messages help." },
  { title: "We diagnose and quote", text: "You get a plain answer on what is wrong, what it takes to fix, and what it costs." },
  { title: "You approve, we fix", text: "Work starts only after you say yes. You get the machine back and a note on what was done." },
];

function Home() {
  return (
    <div className="pg" id="top">
      <AsciiEye />

      <header>
        <div className="masthead">
          <a href="#top" className="logo-link" aria-label="AGKBuilds home">
            <AsciiLogo />
          </a>
        </div>
        <HatchBars />
        <div className="wrap navbar">
          <nav aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>{link.label}</a>
            ))}
          </nav>
          <a className="btn btn-primary" href="#quote">Request a quote</a>
        </div>
      </header>

      <main>
        <section>
          <div className="wrap hero">
            <div className="col">
              <p className="kicker">San Antonio, TX</p>
              <h1>Tech trouble?<br /><span className="accent">We've got you.</span></h1>
              <p className="hero-intro">AGKBuilds is a San Antonio shop for computer repair, custom PC builds, data recovery, and AI tools that save small businesses time.</p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href="#quote">Request a quote <ArrowRight size={18} aria-hidden="true" /></a>
                <a className="btn btn-secondary" href="#consult">Free consultation</a>
                <a className="mail-link" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
                <a className="mail-link" href={`mailto:${CONTACT_EMAIL}`}><Mail size={18} aria-hidden="true" /> {CONTACT_EMAIL}</a>
              </div>
            </div>
            <div className="col">
              <figure className="photo photo-hero">
                <img src="/photos/repair-bench.webp" alt="Inside a Dell desktop with the side panel off, showing the motherboard, CPU cooler and power supply" width={1400} height={1866} />
                <figcaption>On the bench · Dell desktop open for diagnosis</figcaption>
              </figure>
            </div>
          </div>
          <AsciiFlames frames={HERO_FLAMES} />
        </section>

        <section>
          <div className="wrap">
            <RuleLine />
            <div className="facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <p className="fact-label">{fact.label}</p>
                  <p className="fact-text">{fact.text}</p>
                </div>
              ))}
            </div>
            <RuleLine />
          </div>
        </section>

        <section id="services">
          <div className="wrap section-tall">
            <p className="kicker">Services</p>
            <h2>What we fix, build, and recover.</h2>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, text }) => (
                <article className="card" key={title}>
                  <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SparkleDivider />

        <section id="ai">
          <div className="wrap section-tall">
            <p className="kicker">AI and automation</p>
            <h2>AI that does the busywork.</h2>
            <p className="lead">AGKBuilds also helps small businesses put AI to work. We find the repeat tasks eating up your week, set up tools to handle them, and show you how everything runs.</p>
            <div className="service-grid">
              {aiServices.map(({ icon: Icon, title, text }) => (
                <article className="card" key={title}>
                  <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="hero-actions">
              <a className="btn btn-secondary" href="#quote">Ask about AI help</a>
            </div>
          </div>
        </section>

        <section id="lessons" className="band">
          <div className="wrap section-tall">
            <p className="kicker">One-on-one AI lessons</p>
            <h2>Start free, then go one session at a time.</h2>
            <ol className="steps">
              {lessonSteps.map((step, index) => (
                <li key={step.title}>
                  <p className="step-number">0{index + 1}</p>
                  <h3>{step.title}</h3>
                  <p className="step-text">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="lead">Extra single sessions are $45. Adults only, by video or in a public place. Pay by Cash App or Zelle before the session. Reschedule with 24 hours' notice; a missed session counts as used. If my connection or tools fail, we reschedule at no charge. Unused pack sessions are refunded at $37.50 each on request.</p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href="#quote" onClick={() => window.dispatchEvent(new CustomEvent(NEED_EVENT, { detail: LESSONS_NEED }))}>Book a free call <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="consult" className="band">
          <div className="wrap section-tall">
            <p className="kicker">Free consultation</p>
            <h2>Not sure where to start? The first talk is free.</h2>
            <p className="lead">Tell us about your business, your idea, or the computer giving you trouble, and we will talk through what would help. The consultation costs nothing and you are under no obligation. Rates stay affordable after that, and you approve any price before work starts.</p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href="#quote">Get a free consultation <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <SparkleDivider />

        <section id="builds">
          <div className="wrap section split">
            <div className="col">
              <figure className="photo photo-build">
                <img src="/photos/custom-build.webp" alt="A Gigabyte motherboard with CPU cooler, RAM and power cables set up on a test bench" width={1400} height={1866} loading="lazy" />
                <figcaption>Test bench · parts checked before assembly</figcaption>
              </figure>
            </div>
            <div className="col">
              <p className="kicker">Custom builds</p>
              <h2>Built for how you actually use it.</h2>
              <p className="lead">Parts are picked with you, assembled cleanly, and tested before the machine leaves the bench. You get a computer that fits your budget and your work.</p>
              <ul className="check-list">
                {buildTypes.map((type) => (
                  <li key={type}><Check size={18} strokeWidth={2.2} aria-hidden="true" />{type}</li>
                ))}
              </ul>
              <a className="btn btn-secondary" href="#quote">Ask about a build</a>
            </div>
          </div>
        </section>

        <SparkleDivider />

        <section id="work">
          <div className="wrap section split">
            <div className="col">
              <figure className="photo photo-handheld">
                <img src="/photos/handheld-repair.webp" alt="The inside of an R36S handheld game console with a clear purple shell, showing the circuit board, speaker and screen cable" width={1000} height={1462} loading="lazy" />
                <figcaption>Screen repair · R36S handheld, back off</figcaption>
              </figure>
            </div>
            <div className="col">
              <p className="kicker">Recent work</p>
              <h2>Screen repair on a handheld.</h2>
              <p className="lead">A screen repair on an R36S handheld game console, shown with the back off and the board exposed.</p>
            </div>
          </div>
          <div className="wrap section software">
            <p className="kicker">Custom software</p>
            <h2>Custom software, too.</h2>
            <p className="lead">The same handheld runs a custom setup: ROCKNIX with a theme built around the AGKBuilds look, with system logos laid over an ASCII eye.</p>
            <figure className="photo photo-wide">
              <img src="/photos/handheld-software.webp" alt="Six screens from the handheld's custom theme: Capcom, Super Nintendo and Game Boy system screens over an ASCII eye, a game list, the main menu and the interface settings" width={1600} height={812} loading="lazy" />
              <figcaption>Custom theme · ROCKNIX on the R36S</figcaption>
            </figure>
          </div>
        </section>

        <SparkleDivider />

        <section id="process" className="band">
          <div className="wrap section-tall">
            <p className="kicker">How it works</p>
            <h2>Three steps, no surprises.</h2>
            <ol className="steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <p className="step-number">0{index + 1}</p>
                  <h3>{step.title}</h3>
                  <p className="step-text">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SparkleDivider />

        <section id="community">
          <div className="wrap section community">
            <div className="community-copy">
              <p className="kicker">Community</p>
              <h2>Hang out on Discord.</h2>
              <p className="lead">The community lives on Discord. See who is online, jump in, and ask a question about builds, repairs, or anything in between.</p>
            </div>
            <div className="discord-frame">
              <p className="frame-label">Discord · live</p>
              <iframe className="discord-widget" title="Discord server widget" src="https://discord.com/widget?id=1214174485444296764&theme=dark" width="350" height="500" loading="lazy" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts" />
            </div>
          </div>
        </section>

        <SparkleDivider />

        <section id="quote" className="band">
          <div className="wrap section-tall quote">
            <div className="quote-copy">
              <p className="kicker">Contact</p>
              <h2 className="quote-title">Need a fix?<br /><span className="accent">Request a quote.</span></h2>
              <p className="lead">Tell us what is going on and we will get back to you with a plain answer and a price. Asking about AI or automation? Your first consultation is free. Prefer to call or email? Reach us directly.</p>
              <div className="contact-links">
                <a className="mail-link mail-link-lg" href={PHONE_HREF}><Phone size={20} aria-hidden="true" /> {PHONE_DISPLAY}</a>
                <a className="mail-link mail-link-lg" href={`mailto:${CONTACT_EMAIL}`}><Mail size={20} aria-hidden="true" /> {CONTACT_EMAIL}</a>
              </div>
            </div>
            <QuoteForm />
          </div>
          <AsciiFlames frames={BASE_FLAMES} />
        </section>
      </main>

      <footer>
        <HatchBars />
        <div className="wrap footer-row">
          <a href="#top" className="footer-mark">AGK<span className="accent">Builds</span></a>
          <p>San Antonio, TX · © {new Date().getFullYear()} AGKBuilds</p>
          <a className="footer-mail" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
