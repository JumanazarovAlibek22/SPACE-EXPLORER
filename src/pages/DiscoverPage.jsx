import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Brain,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import DiscoveryModal from '../components/DiscoveryModal';
import { DISCOVERIES } from '../data/discoveries';
import { QUIZ_QUESTIONS } from '../data/quiz';

export default function DiscoverPage() {
  const [searchParams] = useSearchParams();
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Quiz state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const topicId = searchParams.get('topic');
    if (topicId) {
      const found = DISCOVERIES.find((d) => d.id === topicId);
      if (found) setSelectedTopic(found);
    }
  }, [searchParams]);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const progress = ((currentIdx + (finished ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const scorePercent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  const verdict =
    scorePercent >= 90
      ? 'Commander of the Cosmos!'
      : scorePercent >= 70
      ? 'Stellar Explorer!'
      : scorePercent >= 50
      ? 'Promising Cadet!'
      : 'Keep Stargazing & Try Again!';

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Cosmic Academy
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-5xl">
            Space Discoveries
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Clear, scientifically grounded guides to the universe’s most extraordinary phenomena.
            Select any topic to open a detailed briefing.
          </p>
        </motion.div>

        {/* Discoveries Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DISCOVERIES.map((topic, idx) => (
            <motion.button
              key={topic.id}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.3) }}
              onClick={() => setSelectedTopic(topic)}
              className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden text-left cursor-pointer"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#03040B]">
                <img
                  src={topic.image}
                  alt={topic.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10182A] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#03040B]/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F8FAFC] uppercase backdrop-blur-md">
                  {topic.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl font-bold text-[#F8FAFC] group-hover:text-[#00D4FF] transition-colors">
                  {topic.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">{topic.tagline}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                  Explore Topic <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* INTERACTIVE 15-QUESTION SPACE QUIZ */}
        <section id="quiz" className="mt-24 scroll-mt-24">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              <Brain className="h-3.5 w-3.5" /> Interactive Challenge
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
              Space Knowledge Quiz
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#94A3B8]">
              15 questions across planets, space missions, black holes, and cosmology.
            </p>
          </div>

          <div className="glass-card mx-auto mt-10 max-w-3xl border-[#38BDF8]/30 p-6 sm:p-8">
            {/* Progress Bar */}
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
              <span>
                {finished
                  ? 'Quiz Complete'
                  : `Question ${currentIdx + 1} of ${QUIZ_QUESTIONS.length}`}
              </span>
              <span className="text-[#00D4FF]">Score: {score}</span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#00D4FF] to-[#8B5CF6]"
                initial={false}
                animate={{ width: `${finished ? 100 : Math.max(progress, 6)}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <AnimatePresence mode="wait">
              {finished ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/15 text-[#00D4FF] shadow-[0_0_32px_rgba(0,212,255,0.3)]">
                    <Trophy className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                    {verdict}
                  </h3>
                  <p className="mt-2 text-base text-[#CBD5E1]">
                    You scored{' '}
                    <span className="font-bold text-[#00D4FF]">
                      {score} / {QUIZ_QUESTIONS.length}
                    </span>{' '}
                    ({scorePercent}%)
                  </p>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="cyan-glow-btn mt-8 inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#03040B] uppercase cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" /> Restart Quiz
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={currentQ.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.28 }}
                  className="mt-7"
                >
                  <h3 className="font-heading text-lg font-bold leading-snug text-[#F8FAFC] sm:text-xl">
                    {currentQ.question}
                  </h3>

                  <div className="mt-6 space-y-3">
                    {currentQ.options.map((option, i) => {
                      const answered = selectedOption !== null;
                      const isCorrect = i === currentQ.correctIndex;
                      const isPicked = i === selectedOption;

                      let btnStyle =
                        'border-white/15 bg-[#080D1B]/75 text-[#CBD5E1] hover:border-[#38BDF8]/55 hover:bg-[#38BDF8]/10 hover:text-white';
                      if (answered) {
                        if (isCorrect) {
                          btnStyle = 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200';
                        } else if (isPicked && !isCorrect) {
                          btnStyle = 'border-rose-400/70 bg-rose-500/15 text-rose-200';
                        } else {
                          btnStyle = 'border-white/10 bg-[#080D1B]/40 text-[#64748B]';
                        }
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectOption(i)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${btnStyle} ${
                            answered ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span>{option}</span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                          )}
                          {answered && isPicked && !isCorrect && (
                            <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Feedback */}
                  <AnimatePresence>
                    {selectedOption !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-5 rounded-xl border border-white/10 bg-[#080D1B]/80 p-4 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm"
                      >
                        <span
                          className={`font-bold ${
                            selectedOption === currentQ.correctIndex
                              ? 'text-emerald-400'
                              : 'text-rose-400'
                          }`}
                        >
                          {selectedOption === currentQ.correctIndex ? 'Correct! ' : 'Not quite. '}
                        </span>
                        {currentQ.explanation}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Next Button */}
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      disabled={selectedOption === null}
                      onClick={handleNext}
                      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold tracking-wider uppercase transition-all ${
                        selectedOption === null
                          ? 'cursor-not-allowed border border-white/10 bg-white/5 text-[#64748B]'
                          : 'cyan-glow-btn text-[#03040B] cursor-pointer'
                      }`}
                    >
                      {currentIdx + 1 >= QUIZ_QUESTIONS.length ? 'See Results' : 'Next Question'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>

      <DiscoveryModal topic={selectedTopic} onClose={() => setSelectedTopic(null)} />
    </PageTransition>
  );
}
