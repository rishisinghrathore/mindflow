import { useEffect, useRef, useState } from "react"

export function App() {
  const [started, setStarted] = useState(false)
  const faqs = ["What is the ADHD trait profile?", "Is this assessment a diagnosis?", "How long does the assessment take?"]

  if (started) {
    return <AssessmentScreen onBack={() => setStarted(false)} />
  }

  return (
    <main className="adhd-page">
      <nav className="adhd-nav"><img className="adhd-logo" src="/concentric-logo.svg" alt="Mindflow" /><button className="adhd-pill" onClick={() => setStarted(true)}>Start test</button></nav>
      <section className="adhd-hero"><div className="adhd-hero-copy"><p className="adhd-eyebrow">Takes 5 minutes</p><h1>Discover your <span>ADHD</span><br />trait profile</h1><p className="adhd-description">Get personalized insights into your ADHD traits and how they influence your personality</p><button className="adhd-start" onClick={() => setStarted(true)}>Start ADHD Test</button><p className="adhd-note">*No sign in required</p></div><div className="adhd-hero-image"><img src="/adhd-hero.png" alt="" /></div></section>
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
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})
  const [screen, setScreen] = useState(0)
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
  if (analyzing) return <AnalyzingScreen onBack={onBack} />
  const handleBack = () => {
    if (screen > 0) {
      setScreen((current) => current - 1)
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

function AnalyzingScreen({ onBack }: { onBack: () => void }) {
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
        setActiveStage((stage) => stage + 1)
        setStageProgress(0)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [activeStage])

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

export default App
