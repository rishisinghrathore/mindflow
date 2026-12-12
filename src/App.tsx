import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BrowserRouter, Route, Routes, useNavigate, useSearchParams } from "react-router-dom"

function LandingScreen() {
  const navigate = useNavigate()
  const [started, setStarted] = useState(false)
  const faqs = ["What is the ADHD trait profile?", "Is this assessment a diagnosis?", "How long does the assessment take?"]

  if (started) return <AssessmentScreen onBack={() => setStarted(false)} />

  return (
    <main className="adhd-page">
      <nav className="adhd-nav"><img className="adhd-logo" src="/concentric-logo.svg" alt="Mindflow" /><button className="adhd-pill" onClick={() => navigate("/adhd?step=1")}>Start test</button></nav>
      <section className="adhd-hero"><div className="adhd-hero-copy"><p className="adhd-eyebrow">Takes 5 minutes</p><h1>Discover your <span>ADHD</span><br />trait profile</h1><p className="adhd-description">Get personalized insights into your ADHD traits and how they influence your personality</p><button className="adhd-start" onClick={() => navigate("/adhd?step=1")}>Start ADHD Test</button><p className="adhd-note">*No sign in required</p></div><div className="adhd-hero-image"><img src="/adhd-hero.png" alt="" /></div></section>
      <section className="adhd-steps"><div className="adhd-step-row"><article className="adhd-step"><b>1</b><h2>Prepare yourself</h2><p>Find a quiet place where you can focus without distractions.</p></article><article className="adhd-step"><b>2</b><h2>Complete the test</h2><p>Answer 100 questions about how you focus and act day to day.</p></article></div><article className="adhd-step adhd-step-wide"><b>3</b><h2>Receive your insights</h2><p>Get a clear report on your attention patterns, strengths, and challenges.</p></article></section>
      <section className="attention-section"><p className="adhd-eyebrow">ADHD assessment</p><h2>Understand your attention patterns</h2><p className="attention-description">Complete a short assessment to get a clear, personalized report on your focus, habits, and daily behavior.</p><div className="clarity-card"><div className="attention-art"><img className="attention-full-image" src="/attention-section.png" alt="Attention patterns preview" /></div><div className="clarity-copy"><p className="adhd-eyebrow">Personalized insights</p><h3>Find clarity in how your mind works</h3></div></div></section>
      <section className="insight-cards" aria-label="Mindflow benefits">
        <article className="insight-card">
          <img className="insight-card-art" src="/card-journey.svg" alt="Your journey to a better you preview" />
          <div className="insight-card-copy"><p className="adhd-eyebrow">Your journey</p><h3>Your journey to a better you</h3><p>Build small habits, track your progress, and keep moving forward at your own pace.</p></div>
        </article>
        <article className="insight-card">
          <img className="insight-card-art" src="/card-read-learn-grow.svg" alt="Read, learn and grow preview" />
          <div className="insight-card-copy"><p className="adhd-eyebrow">Learn and grow</p><h3>Read, learn and grow</h3><p>Explore practical articles and guided tools that make wellbeing easier to understand.</p></div>
        </article>
      </section>
      <section className="feature-sections" aria-label="Mindflow features">
        <article className="feature-section">
          <div className="feature-section-copy">
            <p className="adhd-eyebrow">Features</p>
            <h2>Content designed for real life</h2>
            <p>Discover audio, articles, and guided breathing tools that work together to help you sleep better, focus longer, and feel more in control.</p>
          </div>
          <img className="feature-section-art" src="/feature-content.svg" alt="Journal entries feature preview" />
        </article>
        <article className="feature-section">
          <div className="feature-section-copy">
            <p className="adhd-eyebrow">Audio</p>
            <h2>Sleep sounds, focus music, and guided sessions</h2>
            <p>From brown noise to thunderstorms, campfire ambience to binaural beats; find the perfect soundscape for sleep, focus, or relaxation. Curated by sleep researchers.</p>
            <a className="feature-section-cta" href="#audio">Try for free</a>
          </div>
          <img className="feature-section-art" src="/feature-audio.svg" alt="Audio article feature preview" />
        </article>
        <article className="feature-section">
          <div className="feature-section-copy">
            <p className="adhd-eyebrow">Library</p>
            <h2>Read or listen to expert articles</h2>
            <p>Every article comes with a full audio version — like a podcast. Learn about stress physiology, sleep science, mental health, and more while commuting, walking, or relaxing.</p>
            <a className="feature-section-cta" href="#library">Try for free</a>
          </div>
          <img className="feature-section-art" src="/feature-library.svg" alt="Expert article feature preview" />
        </article>
        <article className="feature-section">
          <div className="feature-section-copy">
            <p className="adhd-eyebrow">Breathing</p>
            <h2>Guided breathing for calm, focus, and sleep</h2>
            <p>4-7-8 Breathing, Box Breathing, and more. Visual-guided techniques used by therapists and military professionals to manage anxiety, sharpen focus, and fall asleep faster.</p>
            <a className="feature-section-cta" href="#breathing">Try for free</a>
          </div>
          <img className="feature-section-art" src="/feature-breathing.svg" alt="Guided breathing feature preview" />
        </article>
      </section>
      <section className="adhd-faq"><p className="adhd-eyebrow">FAQ</p><h2>Everything you need to know</h2>{faqs.map((question) => <button className="faq-row" key={question}><span>{question}</span><b>+</b></button>)}</section>
      <section className="reviews"><p className="adhd-eyebrow">Reviews</p><h2>What people are saying</h2><article className="review-card"><p>“The assessment helped me understand my attention patterns in a way that finally felt clear and useful.”</p><div><span className="avatar" /><strong>Alex</strong><small>ADHD assessment</small></div></article><article className="review-card"><p>“A thoughtful, easy-to-follow experience with insights I could actually use day to day.”</p><div><span className="avatar" /><strong>Sam</strong><small>Mindflow member</small></div></article><article className="review-card"><p>“It gave me a simple way to reflect on my strengths and the habits I want to build.”</p><div><span className="avatar" /><strong>Jordan</strong><small>ADHD assessment</small></div></article></section>
      <footer className="adhd-footer"><img className="footer-mark" src="/concentric-logo.svg" alt="Mindflow" /><p className="footer-intro">Science-backed wellness tools for self-discovery and daily improvement.</p><div className="footer-group"><h3>Product</h3><a href="#adhd">ADHD Test</a><a href="#assessments">Assessments</a><a href="#audio">Audio Library</a><a href="#breathing">Breathing</a></div><div className="footer-group"><h3>Company</h3><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="#refund">Refund Policy</a><a href="#terms">Terms of Service</a><a href="#privacy">Privacy Policy</a><a href="#health">Health Disclaimer</a></div><div className="footer-bottom"><small>© 2026 Mind Profile. All rights reserved.</small><p>The test is free to take, but full results require a subscription. Provided for educational and entertainment purposes only, not a professional evaluation. 7-day trial for $1.99, then $39.99 a month unless canceled (prices may vary by country and promotions).</p></div></footer>
    </main>
  )
}

function AssessmentScreen({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})
  const [screen, setScreen] = useState(() => Math.max(0, Math.min(4, Number(searchParams.get("step") ?? "1") - 1)))
  const [analyzing, setAnalyzing] = useState(false)
  const answers = ["Never", "Rarely", "Sometimes", "Often", "Very often"]
  const questions = [
    "I lose track of what I am doing", "I put off tasks that require sustained effort", "I misplace items I use every day", "I underestimate how long tasks will take", "I feel restless when sitting for a while",
    "I forget instructions shortly after hearing them", "I start projects without finishing them", "I forget important dates or deadlines", "I struggle to plan my day", "I fidget during meetings or classes",
    "I overlook details in everyday tasks", "I find repetitive tasks difficult to complete", "I struggle to remember appointments", "I find it hard to prioritize tasks", "I prefer activities that involve movement",
    "I find background noise distracting", "I switch tasks before finishing the first one", "I leave home without things I need", "I often rush to meet deadlines", "I find quiet activities challenging",
    "I struggle to finish reading long passages", "I need reminders to complete routine work", "I forget why I entered a room", "I lose track of time while working", "I feel an urge to get up and move",
  ]
  const visibleQuestions = questions.slice(screen * 5, screen * 5 + 5)
  const isLastScreen = screen === Math.ceil(questions.length / 5) - 1
  const questionRefs = useRef<Record<string, HTMLElement | null>>({})
  const currentScreenComplete = visibleQuestions.every((question) => Boolean(selectedAnswers[question]))
  if (analyzing) return <AnalyzingScreen onBack={onBack} onComplete={() => navigate("/adhd/results")} />
  const handleBack = () => {
    if (screen > 0) {
      setScreen((current) => current - 1)
      navigate(`/adhd?step=${screen}`)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      onBack()
    }
  }
  const selectAnswer = (question: string, label: string) => {
    setSelectedAnswers((current) => ({ ...current, [question]: label }))
    const nextQuestion = visibleQuestions[visibleQuestions.indexOf(question) + 1]
    if (nextQuestion) {
      window.setTimeout(() => questionRefs.current[nextQuestion]?.scrollIntoView({ behavior: "smooth", block: "center" }), 120)
    }
  }
  const handleNext = () => {
    if (!currentScreenComplete) return
    if (isLastScreen) {
      setAnalyzing(true)
      return
    }
    setScreen((current) => current + 1)
    navigate(`/adhd?step=${screen + 2}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="assessment-page">
      <div className="assessment-nav">
        <button className="assessment-back" aria-label={screen > 0 ? "Back to previous question screen" : "Back to introduction"} onClick={handleBack}>‹</button>
        <header className="assessment-header">
          <h1>ADHD Assessment</h1>
          <span className="assessment-progress" aria-label={`${Math.round(((screen + 1) / 5) * 100)} percent complete`} />
        </header>
      </div>
      <h2>How true is each statement for you?</h2>
      {visibleQuestions.map((question) => (
        <section className="question-card question-card-labeled" key={question} ref={(node) => { questionRefs.current[question] = node }}>
        <p>{question}</p>
        <div className="response-scale">
          {answers.map((label, answerIndex) => (
            <button className={`response-option response-${answerIndex} ${selectedAnswers[question] === label ? "selected" : ""}`} key={label} onClick={() => selectAnswer(question, label)}>
              <span aria-hidden="true" />
              <small>{label}</small>
            </button>
          ))}
        </div>
        </section>
      ))}
      <div className="assessment-bottom-bar">
        <button type="button" className={`assessment-next ${currentScreenComplete ? "enabled" : ""}`} disabled={!currentScreenComplete} onClick={handleNext}>{isLastScreen ? "Finish" : "Next"}</button>
        <p className="assessment-note">All questions must be answered before you continue.</p>
      </div>
    </main>
  )
}

function AnalyzingScreen({ onBack, onComplete }: { onBack: () => void; onComplete: () => void }) {
  const stages = [
    ["ADHD Patterns", "Understanding your common attention, energy, and focus habits"],
    ["Core Strengths", "Identifying where your creativity, drive, and quick thinking shine"],
    ["Daily Challenges", "Exploring patterns that affect your routines and responsibilities"],
    ["Emotional Wellbeing", "Understanding how you respond to stress and everyday demands"],
    ["Personalized Insights", "Preparing practical strategies based on your responses"],
  ]
  const [activeStage, setActiveStage] = useState(0)
  const [stageProgress, setStageProgress] = useState(0)

  useEffect(() => {
    if (activeStage >= stages.length) return
    const startedAt = Date.now()
    const timer = window.setInterval(() => {
      const progress = Math.min(100, ((Date.now() - startedAt) / 2000) * 100)
      setStageProgress(progress)
      if (progress >= 100) {
        window.clearInterval(timer)
        setActiveStage((stage) => {
          const next = stage + 1
          if (next === stages.length) window.setTimeout(onComplete, 0)
          return next
        })
        setStageProgress(0)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [activeStage, onComplete])

  const completeCount = Math.min(activeStage, stages.length)
  const percentage = Math.min(100, Math.round((completeCount * 100 + (activeStage < stages.length ? stageProgress : 0)) / stages.length))

  return (
    <main className="assessment-page analyzing-page">
      <div className="assessment-nav">
        <button className="assessment-back" aria-label="Back to introduction" onClick={onBack}>‹</button>
        <header className="assessment-header"><h1>ADHD Assessment</h1><span className="assessment-progress" aria-label={`${percentage}% complete`} /></header>
      </div>
      <div className="analysis-list">
        {stages.map(([title, description], index) => {
          const done = index < activeStage
          const running = index === activeStage && activeStage < stages.length
          const fill = done ? 100 : running ? stageProgress : 0
          return <article className="analysis-card" key={title} style={{ background: `linear-gradient(to right, #e2f0d5 ${fill}%, #f8f8f4 ${fill}%)` }}><div><h2>{title}</h2><p>{description}</p></div><div className="analysis-status-wrap"><span className={`analysis-status ${done ? "complete" : ""}`}>{done ? "✓" : ""}</span>{running && <small>{Math.round(stageProgress)}%</small>}</div></article>
        })}
      </div>
    </main>
  )
}

function ReportScreen({ onCheckout }: { onCheckout: () => void }) {
  const checkItems = ["A 20-page breakdown of your specific attention and focus patterns", "Analysis across 6 core ADHD dimensions", "Personalized recommendations and routines", "Daily challenges to build on your strengths", "Full access to our library of specialized tests", "Detailed personal reports for every assessment"]
  const testimonials = [
    ["Sarah K.", "I always thought I was just lazy. This report explained exactly why I avoid tasks — and what actually helps me start."],
    ["Alex L.", "It connected everything: procrastination, impulsive decisions, emotional swings."],
    ["Lena M.", "I’ve read about ADHD before, but this felt personal."],
    ["Mike P.", "I stopped blaming myself and started working with my brain instead of against it."],
  ]
  const CheckList = ({ items }: { items: string[] }) => <div className="report-check-list">{items.map((item) => <div className="report-check-row" key={item}><img src="/report/green-check.svg" alt="" /><p>{item}</p></div>)}</div>
  const Offer = () => <section className="report-card report-offer"><div className="report-offer-head"><div><h2>Premium ADHD Trait Report</h2><p>7-day full access</p></div><div className="report-art-badge"><img src="/report/report-art.png" alt="" /></div></div><CheckList items={["Understand how your brain works", "Explore how your focus affects daily routines", "Improve your attention"]} /><button className="report-cta" onClick={onCheckout}>Download report $1.95</button><small>30-day satisfaction guarantee · 100% Secure</small></section>
  return <main className="report-page"><section className="report-timer"><span>Results saved for</span><span>13:42 ◌</span></section><header className="report-intro"><h1>Your ADHD Trait Report is Ready!</h1><p>Your answers revealed real patterns. Here’s what they mean – and what to do about them.</p></header><Offer /><section className="report-card"><h2>Here’s what you’ll get</h2><CheckList items={checkItems} /></section><section className="report-research"><p>Built on decades of attention and behavioral research</p><div /></section><section className="report-card"><h2>Your report is ready</h2><div className="report-preview"><img src="/report/report-art.png" alt="Report preview" /><button className="report-cta" onClick={onCheckout}>Unlock my report</button></div></section><section className="report-card report-inside"><p className="report-eyebrow">A closer look at your ADHD profile</p><h2>What’s inside your report</h2><h3>Discover your unique ADHD profile</h3><p>Gain a clearer understanding of your ADHD-related traits and how they show up in daily life.</p><h3>Explore your strengths and growth areas</h3><p>Learn how to use your best traits and manage your daily challenges.</p><h3>Improve your connections with others</h3><p>Build stronger, more effective relationships in your personal and professional life.</p><img src="/report/report-art.png" alt="Report details" /><button className="report-cta" onClick={onCheckout}>Get My Report $1.95</button></section><h2 className="report-social-title">Trusted by 20,000+ people</h2>{testimonials.map(([name, quote]) => <article className="report-testimonial" key={name}><p>“{quote}”</p><small>{name} · ✓ Verified User</small></article>)}<Offer /><section className="report-card"><h2>After reading your report, you’ll know how to:</h2><CheckList items={["Recognize your focus and distraction patterns", "Start tasks without relying on willpower", "Manage time without constant stress or urgency", "Handle emotional overwhelm more effectively", "Build routines that don’t fall apart after a few days", "Communicate your needs without frustration", "Reduce procrastination without forcing yourself", "Use your ADHD traits as strengths – not obstacles"]} /></section></main>
}

function CheckoutScreen({ onBack, onContinue }: { onBack: () => void; onContinue: () => void }) {
  return <main className="checkout-page"><div className="checkout-header"><button className="checkout-back" onClick={onBack}>‹</button><div className="checkout-timer"><span>Results saved for</span><span>13:40&nbsp; ◌</span></div></div><h1>Get Instant Access to your Results!</h1><section className="checkout-form"><div className="checkout-amount"><span>Amount due:</span><strong>$1.95</strong></div><hr /><div className="pay-row"><button><img src="/checkout/social.svg" alt="" />Pay</button><button><img src="/checkout/google.svg" alt="" />Pay</button></div><p className="checkout-or">or credit card</p><input placeholder="First and last name" /><input placeholder="Email address" /><div className="checkout-card-input"><input placeholder="1234 1234 1234 1234" /><img src="/checkout/visa.svg" alt="Visa" /></div><div className="expiry-row"><input placeholder="MM / YY" /><input placeholder="CVC" /></div><button className="checkout-submit" onClick={onContinue}>Get Instant Access</button><p className="checkout-security">▣ All transactions are SSL secure and encrypted</p><p className="checkout-terms">By continuing, you agree to Whop’s Buyer Terms of Service and Privacy Policy.<br />Powered by Whop</p><div className="checkout-trust"><img src="/checkout/mastercard.svg" alt="Mastercard SecureCode" /><img src="/checkout/visa.svg" alt="Verified Visa" /><img src="/checkout/pci.svg" alt="PCI DSS" /><img src="/checkout/secure.svg" alt="Secure SSL encryption" /><img className="checkout-trust-paypal" src="/checkout/paypal.svg" alt="PayPal Verified" /></div><div className="checkout-placeholder" /><label className="checkout-consent"><input type="checkbox" /> <span>By checking this box, you agree to be charged one dollar and ninety five cents now, accept our Terms of Use, and acknowledge that you have read our Privacy Policy. Your payment will appear as “mindprofile.co” on your statement. At the end of your introductory period, you will be billed thirty nine dollars and ninety nine cents every 1 month until you cancel your subscription. You can cancel anytime. For any inquiries, contact us at support@mindprofile.co</span></label></section><InfoCard icon="/checkout/info.svg" title="An assessment fee is required for our cutting-edge personality test." text="Finding out your exact type of personality and assessing your strengths & weaknesses requires additional processing which is supported by this assessment fee." /><InfoCard icon="/report/green-check.svg" title="Money back guarantee" text="If you are not fully satisfied within the 7-day trial period, just let us know and we will happily process a full refund." /><InfoCard icon="/checkout/shield.svg" title="Secure & encrypted checkout" text="We use industry-standard SSL encryption to protect your payment information." /></main>
}

function InfoCard({ icon, title, text: body }: { icon: string; title: string; text: string }) { const resolvedIcon = title.startsWith("An assessment fee") ? "/checkout/exclamation.svg" : icon; return <section className="checkout-info">{title === "Money back guarantee" ? <span className="outline-check-icon" aria-label="Completed" /> : <img src={resolvedIcon} alt="" />}<h2>{title}</h2><p>{body}</p></section> }

function LoginScreen({ onContinue }: { onContinue: () => void }) { return <main className="login-page"><img className="login-logo" src="/login-logo.svg" alt="" /><section className="login-card"><h1>Sign into your account</h1><input placeholder="Email address" /><button onClick={onContinue}>Continue</button><a href="#password">Sign in with password</a><div className="login-divider"><span />or continue with<span /></div><button className="login-google"><img src="/login-google.svg" alt="" />Sign in with Google</button></section></main> }

function JournalScreen() {
  const [showEntries, setShowEntries] = useState(false)
  const [entry, setEntry] = useState("Today felt calmer once I stopped rushing. I took a short walk, and I am putting one worry on the page right now, letting it go.")
  if (showEntries) return <EntriesScreen onWrite={() => setShowEntries(false)} />
  return <main className="journal-page">
    <header className="journal-header"><img src="/login-logo.svg" alt="Mindflow" /></header>
    <nav className="journal-tabs"><button className="journal-tab active"><img src="/journal/write.svg" alt="" /><span>Write</span></button><button className="journal-tab" onClick={() => setShowEntries(true)}><img src="/journal/entries.svg" alt="" /><span>Entries</span></button></nav>
    <h1>What’s on your mind?</h1>
    <p className="journal-date">Today is Tuesday, 3 November 2026.</p>
    <section className="journal-editor"><textarea value={entry} onChange={(event) => setEntry(event.target.value)} aria-label="Journal entry" /><small>Your thoughts are private.</small></section>
    <button className="journal-save">Save entry</button>
    <footer className="journal-nav"><img src="/journal/home.svg" alt="Home" /><img src="/journal/journal.svg" alt="Journal" /><img src="/journal/insights.svg" alt="Insights" /><img src="/journal/audio.svg" alt="Audio" /><img src="/journal/breathing.svg" alt="Breathing" /><img src="/journal/library.svg" alt="Library" /></footer>
  </main>
}

function EntriesScreen({ onWrite }: { onWrite: () => void }) {
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const [direction, setDirection] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const changeDate = (days: number) => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(20)
    setDirection(days > 0 ? 1 : -1)
    setSelectedDate((current) => {
      const next = new Date(current)
      next.setDate(next.getDate() + days)
      return next
    })
  }
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(selectedDate)
    date.setDate(selectedDate.getDate() + index - 3)
    return date
  })
  const formatDay = (date: Date) => date.toLocaleDateString("en-US", { weekday: "short" })
  const formatDate = (date: Date) => date.getDate().toString()
  const entryText = "Today felt calmer once I stopped rushing. I took a short walk, and I am putting one worry on the page right now, letting the rest wait until tomorrow."
  return <main className="journal-page entries-page">
    <header className="journal-header"><img src="/login-logo.svg" alt="Mindflow" /></header>
    <nav className="journal-tabs"><button className="journal-tab" onClick={onWrite}><img src="/journal/write-entries.svg" alt="" /><span>Write</span></button><button className="journal-tab active entries-active"><img src="/journal/entries-active.svg" alt="" /><span>Entries</span></button></nav>
    <h1>Your journal entries</h1>
    <p className="journal-date">Your notes, one day at a time.</p>
    <section className="saved-entry" onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null }} onTouchEnd={(event) => { const start = touchStartX.current; const end = event.changedTouches[0]?.clientX ?? null; touchStartX.current = null; if (start === null || end === null || Math.abs(end - start) < 40) return; changeDate(end < start ? 1 : -1) }}>
      <div className="weekly-calendar">{weekDates.map((date) => { const isSelected = date.toDateString() === selectedDate.toDateString(); return <div className={isSelected ? "calendar-day selected" : "calendar-day muted"} key={date.toISOString()}><small>{formatDay(date)}</small><strong>{formatDate(date)}</strong></div> })}</div>
      <div className="entry-divider" />
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.p className="entry-copy" key={selectedDate.toISOString()} custom={direction} initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }} transition={{ duration: 0.22, ease: "easeOut" }}>{entryText}</motion.p>
      </AnimatePresence>
      <div className="entry-controls"><button className="previous-day" onClick={() => changeDate(-1)} aria-label="Previous day"><img src="/journal/previous.svg" alt="" /></button><span>{selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span><button className="next-day" onClick={() => changeDate(1)} aria-label="Next day"><img src="/journal/next.svg" alt="" /></button></div>
    </section>
    <footer className="journal-nav"><img src="/journal/home.svg" alt="Home" /><img src="/journal/journal.svg" alt="Journal" /><img src="/journal/insights.svg" alt="Insights" /><img src="/journal/audio.svg" alt="Audio" /><img src="/journal/breathing.svg" alt="Breathing" /><img src="/journal/library.svg" alt="Library" /></footer>
  </main>
}

function RoutedApp() {
  const navigate = useNavigate()
  return <Routes>
    <Route path="/" element={<LandingScreen />} />
    <Route path="/adhd" element={<AssessmentScreen onBack={() => navigate("/")} />} />
    <Route path="/adhd/results" element={<ReportScreen onCheckout={() => navigate("/checkout")} />} />
    <Route path="/checkout" element={<CheckoutScreen onBack={() => navigate("/adhd/results")} onContinue={() => navigate("/login")} />} />
    <Route path="/login" element={<LoginScreen onContinue={() => navigate("/journal")} />} />
    <Route path="/journal" element={<JournalScreen />} />
    <Route path="*" element={<LandingScreen />} />
  </Routes>
}

export default function App() {
  return <BrowserRouter><RoutedApp /></BrowserRouter>
}
