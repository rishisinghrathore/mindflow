import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BrowserRouter, Outlet, Route, Routes, useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { UserNavigation } from "@/components/user-navigation"
import { ChangePasswordPage, PasskeyPage } from "@/components/account-pages"
import { authClient } from "@/lib/auth-client"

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

function LoginScreen({ onContinue }: { onContinue: () => void }) { const signInWithGoogle = async () => { await authClient.signIn.social({ provider: "google", callbackURL: `${window.location.origin}/journal` }) }; return <main className="login-page"><img className="login-logo" src="/login-logo.svg" alt="" /><section className="login-card"><h1>Sign into your account</h1><input placeholder="Email address" /><button onClick={onContinue}>Continue</button><a href="#password">Sign in with password</a><div className="login-divider"><span />or continue with<span /></div><button className="login-google" onClick={signInWithGoogle}><img src="/login-google.svg" alt="" />Sign in with Google</button></section></main> }

function JournalScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const activeTab = location.pathname.endsWith("/entries") ? "entries" : "write"
  const isLibrary = location.pathname === "/library"
  return <main className="journal-page">
    <header className="journal-header"><img src="/login-logo.svg" alt="Mindflow" /><UserNavigation onNavigate={navigate} /></header>
    <nav className="journal-tabs"><motion.button className={`journal-tab ${activeTab === "write" ? "active" : ""}`} onClick={() => navigate("/journal")} whileTap={{ scale: 0.96 }}><img src="/journal/write.svg" alt="" /><span>Write</span></motion.button><motion.button className={`journal-tab ${activeTab === "entries" ? "active" : ""}`} onClick={() => navigate("/journal/entries")} whileTap={{ scale: 0.96 }}><img src="/journal/entries.svg" alt="" /><span>Entries</span></motion.button></nav>
    <Outlet />
    <footer className="journal-nav"><button onClick={() => navigate("/home")}><img src="/journal/home.svg" alt="Home" /></button><button className={!isLibrary ? "nav-active" : ""} onClick={() => navigate("/journal")}><img src="/journal/journal.svg" alt="Journal" /></button><button><img src="/journal/insights.svg" alt="Insights" /></button><button><img src="/journal/audio.svg" alt="Audio" /></button><button><img src="/journal/breathing.svg" alt="Breathing" /></button><button className={isLibrary ? "nav-active" : ""} onClick={() => navigate("/library")}><img src="/journal/library.svg" alt="Library" /></button></footer>
  </main>
}

function JournalWriteScreen() {
  const [entry, setEntry] = useState("Today felt calmer once I stopped rushing. I took a short walk, and I am putting one worry on the page right now, letting it go.")
  return <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
    <h1>What’s on your mind?</h1>
    <p className="journal-date">Today is Tuesday, 3 November 2026.</p>
    <section className="journal-editor"><textarea value={entry} onChange={(event) => setEntry(event.target.value)} aria-label="Journal entry" /><small>Your thoughts are private.</small></section>
    <button className="journal-save">Save entry</button>
  </motion.div>
}

function EntriesScreen() {
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const [direction, setDirection] = useState(0)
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
  return <motion.div className="entries-page" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
    <h1>Your journal entries</h1>
    <p className="journal-date">Your notes, one day at a time.</p>
    <section className="saved-entry">
      <div className="weekly-calendar">{weekDates.map((date) => { const isSelected = date.toDateString() === selectedDate.toDateString(); return <div className={isSelected ? "calendar-day selected" : "calendar-day muted"} key={date.toISOString()}><small>{formatDay(date)}</small><strong>{formatDate(date)}</strong></div> })}</div>
      <div className="entry-divider" />
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.p className="entry-copy" key={selectedDate.toISOString()} custom={direction} initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }} transition={{ duration: 0.22, ease: "easeOut" }}>{entryText}</motion.p>
      </AnimatePresence>
      <div className="entry-controls"><button className="previous-day" onClick={() => changeDate(-1)} aria-label="Previous day"><img src="/journal/previous.svg" alt="" /></button><span>{selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span><button className="next-day" onClick={() => changeDate(1)} aria-label="Next day"><img src="/journal/next.svg" alt="" /></button></div>
    </section>
  </motion.div>
}

function BreathingTasksScreen() {
  const [completedTasks, setCompletedTasks] = useState<number[]>([])
  const tasks = [
    ["Morning reset", "Take five slow breaths before starting your day"],
    ["Box breathing", "Inhale, hold, exhale, and hold for four counts each"],
    ["Calm your body", "Slow your breathing when you notice tension"],
    ["Focus pause", "Take three mindful breaths before beginning a task"],
    ["Grounding breaths", "Notice your breath and three things around you"],
    ["Stress release", "Breathe out slowly and let your shoulders relax"],
    ["One-minute reset", "Follow your breath for sixty quiet seconds"],
    ["Steady rhythm", "Keep an even, comfortable breathing pace"],
    ["Midday pause", "Step away and complete five gentle breaths"],
    ["Long exhale", "Make each exhale a little longer than your inhale"],
    ["Body scan", "Breathe slowly while noticing how your body feels"],
    ["Before a meeting", "Take a few breaths to arrive and feel present"],
    ["Release the rush", "Slow down your breathing before your next activity"],
    ["Evening calm", "Use gentle breaths to transition into a quieter evening"],
    ["4-7-8 practice", "Try four counts in, seven holding, and eight out"],
    ["Mindful listening", "Breathe softly while listening to the sounds around you"],
    ["Sleep preparation", "Take slow breaths as you settle into bed"],
    ["Compassionate breath", "Breathe in kindness and breathe out self-judgment"],
    ["Return to center", "Use your breath to reconnect with the present moment"],
    ["Daily close", "Finish the day with five relaxed, grateful breaths"],
  ].map(([title, description], index) => ({ id: index + 1, title, description }))
  const toggleTask = (id: number) => setCompletedTasks((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])
  return <main className="task-page"><header className="task-page-header"><img src="/login-logo.svg" alt="Mindflow" /><div><p>BREATHING</p><h1>Your breathing tasks</h1></div></header><p className="task-page-intro">Small breathing practices to help you slow down and reset.</p><section className="task-list">{tasks.map((task) => <article className="home-task-card" key={task.id}><div className="home-task-date"><strong>{task.id}</strong><small>Dec</small></div><div className="home-task-copy"><strong className={completedTasks.includes(task.id) ? "complete" : ""}>{task.title}</strong><span>{task.description}</span></div><button className={`home-task-check ${completedTasks.includes(task.id) ? "complete" : ""}`} onClick={() => toggleTask(task.id)} aria-label={`Mark ${task.title} complete`}>{completedTasks.includes(task.id) ? "✓" : ""}</button></article>)}</section></main>
}

function EmptyNavScreen({ title }: { title: string }) {
  const navigate = useNavigate()
  return <main className="library-page"><header className="journal-header"><img src="/login-logo.svg" alt="Mindflow" /></header><section className="empty-nav-page"><h1>{title}</h1></section><footer className="journal-nav"><button className={title === "Home" ? "nav-active" : ""} onClick={() => navigate("/home")}><img src="/journal/home.svg" alt="Home" /></button><button onClick={() => navigate("/journal")}><img src="/journal/journal.svg" alt="Journal" /></button><button className={title === "Insights" ? "nav-active" : ""} onClick={() => navigate("/insights")}><img src="/journal/insights.svg" alt="Insights" /></button><button className={title === "Audio" ? "nav-active" : ""} onClick={() => navigate("/audio")}><img src="/journal/audio.svg" alt="Audio" /></button><button className={title === "Breathing" ? "nav-active" : ""} onClick={() => navigate("/breathing")}><img src="/journal/breathing.svg" alt="Breathing" /></button><button onClick={() => navigate("/library")}><img src="/journal/library.svg" alt="Library" /></button></footer></main>
}

function HomeScreen() {
  const navigate = useNavigate()
  const [mood, setMood] = useState<string | null>(null)
  const [completedTasks, setCompletedTasks] = useState<number[]>([])
  const toggleTask = (taskId: number) => setCompletedTasks((tasks) => tasks.includes(taskId) ? tasks.filter((id) => id !== taskId) : [...tasks, taskId])
  const moods = ["Very low", "Low", "Okay", "Good", "Great"]
  return <main className="home-page"><header className="home-header"><img src="/login-logo.svg" alt="Mindflow" /></header><section className="home-greeting"><p>GOOD MORNING</p><h1>Good morning, Rishi</h1><span>Take a moment to check in with yourself and choose one small thing to focus on today.</span></section><section className="question-card question-card-labeled home-mood-card"><p>How are you feeling today?</p><div className="response-scale">{moods.map((item, index) => <button className={`response-option ${mood === item ? "selected" : ""}`} key={item} onClick={() => setMood(item)}><span className={`response-${index}`} /><small>{item}</small></button>)}</div></section><section className="home-task-card"><div className="home-task-date"><strong>12</strong><small>Dec</small></div><div className="home-task-copy"><strong>Plan tomorrow's priorities</strong><span>Add a short description</span></div><button className={`home-task-check ${completedTasks.includes(1) ? "complete" : ""}`} onClick={() => toggleTask(1)} aria-label="Mark task complete">{completedTasks.includes(1) ? "✓" : ""}</button></section><section className="home-task-card"><div className="home-task-date"><strong>13</strong><small>Dec</small></div><div className="home-task-copy"><strong>Take a mindful break</strong><span>5 minutes of breathing</span></div><button className={`home-task-check ${completedTasks.includes(2) ? "complete" : ""}`} onClick={() => toggleTask(2)} aria-label="Mark task complete">{completedTasks.includes(2) ? "✓" : ""}</button></section><section className="home-task-card"><div className="home-task-date"><strong>14</strong><small>Dec</small></div><div className="home-task-copy"><strong>Write in your journal</strong><span>Capture one thought from today</span></div><button className={`home-task-check ${completedTasks.includes(3) ? "complete" : ""}`} onClick={() => toggleTask(3)} aria-label="Mark task complete">{completedTasks.includes(3) ? "✓" : ""}</button></section><button className="load-more add-task-button">Add task</button><section className="home-journal-entry"><div className="home-calendar"><span><small>Wed</small><b>9</b></span><span><small>Thu</small><b>10</b></span><span><small>Fri</small><b>11</b></span><span className="selected"><small>Sat</small><b>12</b></span><span className="muted"><small>Sun</small><b>13</b></span><span className="muted"><small>Mon</small><b>14</b></span><span className="muted"><small>Tue</small><b>15</b></span></div><div className="home-entry-divider" /><p>Today felt calmer once I stopped rushing. I took a short walk, and I am putting one worry on the page right now, letting the rest wait until tomorrow.</p><div className="home-entry-controls"><button className="previous-day"><img src="/journal/previous.svg" alt="Previous day" /></button><span>Dec 12</span><button className="next-day"><img src="/journal/next.svg" alt="Next day" /></button></div></section><footer className="journal-nav"><button className="nav-active"><img src="/journal/home.svg" alt="Home" /></button><button onClick={() => navigate('/journal')}><img src="/journal/journal.svg" alt="Journal" /></button><button onClick={() => navigate('/insights')}><img src="/journal/insights.svg" alt="Insights" /></button><button onClick={() => navigate('/audio')}><img src="/journal/audio.svg" alt="Audio" /></button><button onClick={() => navigate('/breathing')}><img src="/journal/breathing.svg" alt="Breathing" /></button><button onClick={() => navigate('/library')}><img src="/journal/library.svg" alt="Library" /></button></footer></main>
}

function PostLoginShell() {
  const navigate = useNavigate()
  const location = useLocation()
  const active = location.pathname.startsWith("/journal") ? "journal" : location.pathname.startsWith("/library") ? "library" : location.pathname.startsWith("/insights") ? "insights" : location.pathname.startsWith("/audio") ? "audio" : location.pathname.startsWith("/breathing") ? "breathing" : location.pathname.startsWith("/home") ? "home" : ""
  return <main className="post-login-shell"><Outlet /><footer className="journal-nav shell-nav"><button className={active === "home" ? "nav-active" : ""} onClick={() => navigate("/home")}><img src="/journal/home.svg" alt="Home" /></button><button className={active === "journal" ? "nav-active" : ""} onClick={() => navigate("/journal")}><img src="/journal/journal.svg" alt="Journal" /></button><button className={active === "insights" ? "nav-active" : ""} onClick={() => navigate("/insights")}><img src="/journal/insights.svg" alt="Insights" /></button><button className={active === "audio" ? "nav-active" : ""} onClick={() => navigate("/audio")}><img src="/journal/audio.svg" alt="Audio" /></button><button className={active === "breathing" ? "nav-active" : ""} onClick={() => navigate("/breathing")}><img src="/journal/breathing.svg" alt="Breathing" /></button><button className={active === "library" ? "nav-active" : ""} onClick={() => navigate("/library")}><img src="/journal/library.svg" alt="Library" /></button></footer></main>
}

function HomeScreenWithNavigation() {
  const navigate = useNavigate()
  return <div className="home-page-wrapper"><UserNavigation onNavigate={navigate} /><HomeScreen /></div>
}

function LibraryScreen() {
  const navigate = useNavigate()
  const [activeLibraryTab, setActiveLibraryTab] = useState<"articles" | "courses" | "pdfs">("articles")
  const sections = [
    { title: "Stress & Anxiety", description: "Find calm and build healthier ways to manage everyday stress.", tag: "Stress", featured: "Your Five-Minute Reset: Breath, Stretch, Notice, Repeat Daily", summary: "Take a moment to slow down and reset with a simple daily practice.", read: "8 min read", articles: [["Anxiety", "How to Stop Worrying", "11 min read"], ["Stress", "Signs You're More Stressed Than You Realize", "5 min read"], ["Anxiety", "Box Breathing Explained: A Simple Pattern for Calming Nerves", "5 min read"]] },
    { title: "Sleep", description: "Build better sleep habits and wake up feeling more rested.", tag: "Sleep", featured: "Why You Wake Up at Night and How to Stay Asleep", summary: "What's actually happening in your brain and body during those middle-of-the-night wake-ups, and how to fall back asleep faster.", read: "5 min read", articles: [["Sleep", "How to Fall Asleep Faster Without Medication", "4 min read"], ["Sleep", "How to Create a Sleep-Friendly Environment at Home", "11 min read"], ["Sleep", "Morning Light and Movement: Resetting Your Sleep-Wake Rhythm", ""]] },
    { title: "Relationships & Social", description: "Build stronger connections and navigate social situations with confidence.", tag: "Self-awareness", featured: "Emotional Intelligence and Why It Matters", summary: "How recognizing and managing your emotions shapes the way you connect with others, at home, at work, and everywhere in between.", read: "7 min read", articles: [["Relationships", "How to Resolve Conflict in a Healthy Way", "8 min read"], ["Relationships", "How to Deal With Passive-Aggressive People", "8 min read"], ["Relationships", "How Emotional Intelligence Improves Family Relationships", "10 min read"], ["Relationships", "How to Set Boundaries", ""]] },
    { title: "ADHD & Executive Function", description: "Understand your mind and build routines that work for you.", tag: "ADHD", featured: "How to Deal With Adult ADHD", summary: "Explore practical ways to navigate daily challenges and support executive function.", read: "9 min read", articles: [["ADHD", "How ADHD Affects Relationships", "6 min read"], ["ADHD", "Adult ADHD: Symptoms and Challenges", "8 min read"], ["ADHD", "Building Routines That Stick", "5 min read"]] },
    { title: "Focus & Productivity", description: "Find practical ways to manage distractions and make space for meaningful work.", tag: "Focus", featured: "Digital Overload: How Screens Are Affecting Your Focus", summary: "Explore your digital habits and discover ways to protect your attention.", read: "11 min read", articles: [["Focus", "How to Start When You Feel Stuck", "6 min read"], ["Focus", "Managing Distractions at Work", "8 min read"], ["Focus", "Breaking Tasks Into Smaller Steps", "5 min read"]] },
    { title: "Emotional Wellbeing", description: "Understand your feelings and respond to them with greater awareness.", tag: "Emotions", featured: "Understanding Your Emotional Triggers", summary: "Learn to notice patterns in your emotions and respond with greater intention.", read: "7 min read", articles: [["Emotions", "How to Manage Overwhelming Emotions", "6 min read"], ["Emotions", "Practicing Self-Compassion", "8 min read"], ["Emotions", "Understanding Emotional Regulation", "5 min read"]] },
    { title: "Mindfulness & Breathing", description: "Slow down and reconnect with the present moment.", tag: "Mindfulness", featured: "A Gentle Guide to Mindful Living", summary: "Discover small practices that help you bring awareness into everyday life.", read: "6 min read", articles: [["Mindfulness", "A Five-Minute Grounding Practice", "6 min read"], ["Mindfulness", "Breathing for Everyday Calm", "8 min read"], ["Mindfulness", "How to Start Meditating", "5 min read"]] },
    { title: "Habits & Personal Growth", description: "Create sustainable habits and make progress at your own pace.", tag: "Habits", featured: "Small Habits, Meaningful Change", summary: "Explore how small, consistent actions can support your personal goals.", read: "8 min read", articles: [["Habits", "Building a Morning Routine", "6 min read"], ["Habits", "Letting Go of Perfectionism", "8 min read"], ["Habits", "How to Stay Consistent", "5 min read"]] },
  ]
  return <main className="library-page">
    <header className="journal-header"><img src="/login-logo.svg" alt="Mindflow" /></header>
    <nav className="library-tabs"><button className={`library-tab ${activeLibraryTab === "articles" ? "active" : ""}`} onClick={() => setActiveLibraryTab("articles")}><img src="/library-tab-articles.svg" alt="" /><span>Articles</span></button><button className={`library-tab ${activeLibraryTab === "courses" ? "active" : ""}`} onClick={() => setActiveLibraryTab("courses")}><img src="/library-tab-courses.svg" alt="" /><span>Courses</span></button><button className={`library-tab ${activeLibraryTab === "pdfs" ? "active" : ""}`} onClick={() => setActiveLibraryTab("pdfs")}><img src="/library-tab-pdfs.svg" alt="" /><span>PDFs</span></button></nav>
    <div className="library-sections">{activeLibraryTab === "articles" ? sections.map((section) => <section className="library-section" key={section.title}>
      <h1>{section.title}</h1><p className="library-description">{section.description}</p>
      <article className="featured-article"><div className="library-placeholder" /><p className="library-tag">{section.tag}</p><h2>{section.featured}</h2><p className="featured-summary">{section.summary}</p><small>{section.read}</small></article>
      {section.articles.map(([tag, title, read]) => <article className="library-article" key={title}><div className="article-thumbnail" /><div><p className="library-tag">{tag}</p><h3>{title}</h3>{read && <small>{read}</small>}</div></article>)}
      <button className="load-more"><span>Load more</span></button>
    </section>) : null}</div>
    <footer className="journal-nav"><button onClick={() => navigate("/home")}><img src="/journal/home.svg" alt="Home" /></button><button onClick={() => navigate("/journal")}><img src="/journal/journal.svg" alt="Journal" /></button><button onClick={() => navigate("/insights")}><img src="/journal/insights.svg" alt="Insights" /></button><button onClick={() => navigate("/audio")}><img src="/journal/audio.svg" alt="Audio" /></button><button onClick={() => navigate("/breathing")}><img src="/journal/breathing.svg" alt="Breathing" /></button><button className="nav-active" onClick={() => navigate("/library")}><img src="/journal/library.svg" alt="Library" /></button></footer>
  </main>
}

function RoutedApp() {
  const navigate = useNavigate()
  return <Routes>
    <Route path="/" element={<LandingScreen />} />
    <Route element={<PostLoginShell />}>
      <Route path="home" element={<HomeScreenWithNavigation />} />
      <Route path="journal" element={<JournalScreen />}><Route index element={<JournalWriteScreen />} /><Route path="entries" element={<EntriesScreen />} /></Route>
      <Route path="library" element={<LibraryScreen />} />
      <Route path="account/password" element={<ChangePasswordPage />} />
      <Route path="account/passkey" element={<PasskeyPage />} />
      <Route path="insights" element={<EmptyNavScreen title="Insights" />} />
      <Route path="audio" element={<EmptyNavScreen title="Audio" />} />
      <Route path="breathing" element={<BreathingTasksScreen />} />
    </Route>
    <Route path="/adhd" element={<AssessmentScreen onBack={() => navigate("/")} />} />
    <Route path="/adhd/results" element={<ReportScreen onCheckout={() => navigate("/checkout")} />} />
    <Route path="/checkout" element={<CheckoutScreen onBack={() => navigate("/adhd/results")} onContinue={() => navigate("/login")} />} />
    <Route path="/login" element={<LoginScreen onContinue={() => navigate("/journal")} />} />
    <Route path="*" element={<LandingScreen />} />
  </Routes>
}

export default function App() {
  return <BrowserRouter><RoutedApp /></BrowserRouter>
}
