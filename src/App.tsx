import React from "react";
import { Navbar } from "./components/Navbar";
import { Section } from "./components/Section";
import { profile } from "./content/profile";
import { LinkButton } from "./components/LinkButton";
import { Chip } from "./components/Chip";
import { EasterEggCat } from "./components/EasterEggCat";
import { Loader } from "./components/Loader";
import { motion } from "framer-motion";
import { CommandPalette } from "./components/CommandPalette";
import { ScrollProgress } from "./components/ScrollProgress";
import { ProjectsExplorer } from "./components/ProjectsExplorer";
import { SkillsExplorer } from "./components/SkillsExplorer";
import { Insights } from "./components/Insights";

export function App() {
  const [ready, setReady] = React.useState(false);

  return (
    <>
      <ScrollProgress />
      {!ready ? <Loader onDone={() => setReady(true)} /> : null}
      <Navbar />
      <CommandPalette />

      <main>
        {/* HERO */}
        <section className="px-5 sm:px-8">
          <div className="mx-auto w-full max-w-6xl py-16 sm:py-24">
            <div className="grid gap-10 sm:grid-cols-12 items-center">
              <div className="sm:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cloud/80">
                  <span className="h-2 w-2 rounded-full bg-peri" />
                  {profile.location}
                </div>

                <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">
                  {profile.headline}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-cloud/75 leading-relaxed">
                  {profile.subheadline}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <LinkButton href="#projects">View projects</LinkButton>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition border border-white/10 bg-white/5 hover:bg-white/10"
                  >
                    Contact
                  </a>
                  <a
                    href="/resume.pdf"
                    className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition border border-white/10 bg-white/5 hover:bg-white/10"
                    target="_blank"
                    rel="noreferrer"
                    title="Drop your latest PDF into /public/resume.pdf"
                  >
                    Resume PDF
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {profile.primaryFocus.map((x) => (
                    <Chip key={x} className="bg-peri/10 border-peri/30">{x}</Chip>
                  ))}
                </div>

                <div className="mt-6 text-sm text-cloud/60">
                  {profile.personalityLine}
                </div>

                <div className="mt-5 text-xs text-cloud/45">
                  Pro tip: press <span className="text-cloud/70 font-medium">Ctrl/⌘ K</span> to jump sections.
                </div>
              </div>

              <div className="sm:col-span-5">
                <div className="rounded-xl2 border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6 shadow-soft">
                  <div className="text-sm text-taupe">Quick facts</div>
                  <ul className="mt-3 space-y-2 text-sm text-cloud/80">
                    {profile.quickFacts.map((q) => (
                      <li key={q} className="flex gap-2">
                        <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-peri" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 grid grid-cols-1 gap-3">
                    {profile.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm hover:bg-white/10 transition"
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        <div className="text-cloud/60 text-xs">{l.label}</div>
                        <div className="mt-1">{l.href.replace("mailto:", "")}</div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="mt-10 rounded-xl2 border border-white/10 bg-white/5 p-5 text-sm text-cloud/70"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-cloud/90 font-medium">What I’m optimizing for:</span>{" "}
              impact that’s measurable, explainable, and usable — not just “technically correct.”
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <Section id="about" title="About">
          <div className="grid gap-8 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="text-cloud/75 leading-relaxed">
                I’m a Business Analytics grad student at UMD Smith with hands-on experience delivering dashboards,
                automation, and forecasting for real teams. My sweet spot is the space between business and data:
                translating messy questions into clean analysis, and clean analysis into decisions.
              </p>
              <p className="mt-4 text-cloud/75 leading-relaxed">
                I’ve worked in pharma analytics (Roche) and client-facing analytics delivery (HorizonCore),
                and I’m building toward roles where I can combine stakeholder relationships with strong analytics
                execution — Business Analyst, Analytics, or relationship-heavy roles that still care about data quality.
              </p>

              <div className="mt-6 rounded-xl2 border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-semibold">How I think</div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {[
                    { h: "Start with the real decision", d: "If nobody can act on it, it’s just trivia." },
                    { h: "Make tradeoffs explicit", d: "Accuracy, speed, cost, trust — pick the right mix." },
                    { h: "Design for the user", d: "Dashboards should feel obvious, not impressive." },
                    { h: "Ship → learn → iterate", d: "Fast feedback beats perfect planning." },
                  ].map((x) => (
                    <div key={x.h} className="rounded-xl border border-white/10 bg-ink/40 p-4">
                      <div className="text-sm font-semibold">{x.h}</div>
                      <div className="mt-1 text-sm text-cloud/70">{x.d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="sm:col-span-5 space-y-4">
              <div className="rounded-xl2 border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-semibold">What you’ll get with me</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Stakeholder-ready writeups",
                    "Dashboards people actually use",
                    "Clean KPIs and definitions",
                    "Automation that sticks",
                    "Straight talk, no fluff",
                  ].map((x) => (
                    <Chip key={x}>{x}</Chip>
                  ))}
                </div>
              </div>

              <div className="rounded-xl2 border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-semibold">The “Malay” touch</div>
                <div className="mt-2 text-sm text-cloud/70 leading-relaxed">
                  I keep things professional — but not sterile. If you hang around long enough,
                  you’ll see a tiny cat pop up with a reminder to ship something.
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" title="Projects & case studies">
          <ProjectsExplorer />
        </Section>

        {/* JOURNEY */}
        <Section id="journey" title="Journey">
          <div className="space-y-4">
            {profile.timeline.map((r) => (
              <motion.div
                key={r.org + r.title}
                className="rounded-xl2 border border-white/10 bg-white/5 p-5"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-lg font-semibold">{r.title}</div>
                  <div className="text-sm text-taupe">{r.when}</div>
                </div>
                <div className="mt-1 text-sm text-cloud/70">
                  {r.org} • {r.where}
                </div>
                <ul className="mt-3 list-disc pl-5 text-sm text-cloud/80 space-y-1">
                  {r.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" title="Skills">
          <SkillsExplorer />
        </Section>

        {/* INSIGHTS */}
        <Section id="insights" title="Insights">
          <div className="rounded-xl2 border border-white/10 bg-white/5 p-5 mb-5 text-sm text-cloud/70">
            This keeps the site alive. Add/update links to your best LinkedIn posts in <span className="text-cloud/90 font-medium">profile.ts</span>.
          </div>
          <Insights />
        </Section>

        {/* RESUME */}
        <Section id="resume" title="Resume">
          <div className="rounded-xl2 border border-white/10 bg-white/5 p-6">
            <div className="text-cloud/80">
              Drop your latest resume PDF into <span className="text-cloud/90 font-medium">/public/resume.pdf</span>.
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition bg-peri text-cloud hover:brightness-110"
                target="_blank"
                rel="noreferrer"
              >
                View / Download resume
              </a>
              <a
                href="/resources/portfolio-plan.pdf"
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition border border-white/10 bg-white/5 hover:bg-white/10"
                target="_blank"
                rel="noreferrer"
              >
                Website plan (PDF)
              </a>
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title="Contact">
          <div className="grid gap-8 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div className="rounded-xl2 border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold">Reach out</div>
                <p className="mt-2 text-sm text-cloud/75">
                  If you’re hiring for business-facing analytics roles, or you want to collaborate on a data product,
                  send a note. I reply fast and I keep it direct.
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <a className="underline decoration-white/20 hover:decoration-white" href="mailto:mpatel01@umd.edu">mpatel01@umd.edu</a>
                  <div className="text-cloud/60">College Park, MD (open to relocation)</div>
                </div>
              </div>

              <div className="mt-4 rounded-xl2 border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold">Backend check</div>
                <div className="mt-2 text-sm text-cloud/70">
                  If functions are deployed, this will return a JSON “ok”.
                </div>
                <a
                  href="/.netlify/functions/health"
                  className="mt-3 inline-flex text-sm underline decoration-white/20 hover:decoration-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  /.netlify/functions/health
                </a>
              </div>
            </div>

            <div className="sm:col-span-7">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                className="rounded-xl2 border border-white/10 bg-white/5 p-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don’t fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm">
                    <div className="text-cloud/70">Name</div>
                    <input
                      name="name"
                      required
                      className="mt-2 w-full rounded-xl border border-white/10 bg-ink/40 px-3 py-2 outline-none focus:border-peri"
                    />
                  </label>
                  <label className="text-sm">
                    <div className="text-cloud/70">Email</div>
                    <input
                      type="email"
                      name="email"
                      required
                      className="mt-2 w-full rounded-xl border border-white/10 bg-ink/40 px-3 py-2 outline-none focus:border-peri"
                    />
                  </label>
                </div>

                <label className="mt-4 block text-sm">
                  <div className="text-cloud/70">Message</div>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-ink/40 px-3 py-2 outline-none focus:border-peri"
                  />
                </label>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="rounded-xl bg-peri px-4 py-2 text-sm font-medium hover:brightness-110"
                  >
                    Send
                  </button>

                  <div className="text-xs text-cloud/50">
                    Form submits to Netlify (no backend needed). Optional email function exists in repo.
                  </div>
                </div>
              </form>
            </div>
          </div>
        </Section>

        <footer className="px-5 sm:px-8 border-t border-white/10">
          <div className="mx-auto max-w-6xl py-10 text-sm text-cloud/60 flex flex-wrap items-center justify-between gap-3">
            <div>© {new Date().getFullYear()} {profile.name}</div>
            <div className="flex flex-wrap gap-4">
              {profile.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="underline decoration-white/20 hover:decoration-white"
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>

      <EasterEggCat />
    </>
  );
}
