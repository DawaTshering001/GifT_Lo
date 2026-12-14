import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';
import SectionHeader from './SectionHeader';

export default function LoveQuiz() {
  const { quiz } = loveConfig;
  const questions = quiz.questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (idx) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsCompleted(false);
  };

  const progressPercent = isCompleted
    ? 100
    : ((currentIndex + (hasAnswered ? 1 : 0)) / questions.length) * 100;

  return (
    <section
      id="quiz"
      className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        eyebrow={quiz.eyebrow}
        title={quiz.title}
        subtitle={quiz.subtitle}
      />

      <div className="glass-panel mx-auto max-w-2xl rounded-3xl p-6 shadow-glow-purple sm:p-10">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-lavender-200/80">
            <span>
              {isCompleted
                ? 'Quiz Complete ✨'
                : `Question ${currentIndex + 1} of ${questions.length}`}
            </span>
            <span>{score} sweet points</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blossom-400 to-lavender-400"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="font-serif text-2xl font-semibold text-warmwhite sm:text-3xl">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isPicked = selectedOption === idx;
                  const isRightChoice = idx === currentQuestion.correctIndex;

                  let buttonClasses =
                    'border-white/15 bg-white/5 text-lavender-100 hover:border-blossom-300/50 hover:bg-white/10';
                  if (hasAnswered) {
                    if (isRightChoice) {
                      buttonClasses =
                        'border-blossom-400 bg-blossom-500/20 text-white shadow-glow';
                    } else if (isPicked) {
                      buttonClasses =
                        'border-lavender-400/60 bg-lavender-500/20 text-lavender-100';
                    } else {
                      buttonClasses =
                        'border-white/10 bg-white/[0.03] text-lavender-200/55';
                    }
                  }

                  return (
                    <motion.button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      whileHover={!hasAnswered ? { scale: 1.015 } : undefined}
                      whileTap={!hasAnswered ? { scale: 0.985 } : undefined}
                      className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all sm:px-5 sm:text-base ${buttonClasses}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && isRightChoice && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-blossom-300" />
                      )}
                      {hasAnswered && isPicked && !isRightChoice && (
                        <Heart className="h-5 w-5 shrink-0 fill-lavender-300 text-lavender-300" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Sweet response message */}
              <AnimatePresence>
                {hasAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-blossom-300/30 bg-gradient-to-r from-blossom-500/15 to-lavender-500/15 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
                      <p className="text-sm leading-relaxed text-warmwhite sm:text-base">
                        {isCorrect
                          ? currentQuestion.correctMessage
                          : currentQuestion.wrongMessage}
                      </p>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blossom-500 to-lavender-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
                      >
                        <span>
                          {currentIndex + 1 < questions.length
                            ? 'Next Question'
                            : 'See Your Result'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="quiz-complete"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="py-4 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blossom-500/25 ring-2 ring-blossom-300/50"
              >
                <Heart className="h-8 w-8 fill-blossom-400 text-blossom-200" />
              </motion.div>

              <p className="text-xs font-semibold tracking-widest text-blossom-300 uppercase">
                You got {score} out of {questions.length}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-gradient-romantic sm:text-4xl">
                {quiz.completionTitle}
              </h3>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-lavender-200/90">
                {quiz.completionMessage}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-blossom-300/35 bg-white/5 px-5 py-2.5 text-sm font-semibold text-blossom-200 transition-colors hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Play Again</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
