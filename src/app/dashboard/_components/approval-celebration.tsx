"use client"

import confetti from "canvas-confetti"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState, useSyncExternalStore } from "react"

import type { SchoolPeriod } from "@/actions/get-grades"

const CELEBRATED_KEY = "approval-celebrated"
const VISIBLE_MS = 2400
const WORD_MS = 450
const ECHO_MS = 220
const SNAP = [0.23, 1, 0.32, 1] as const

const FOLHA_CONFETTI = ["#187e36", "#115629", "#58b043", "#dca81c", "#e3664f"]

const LINES = [
  [{ word: "Passou", delay: 0 }],
  [
    { word: "em", delay: 0.07 },
    { word: "tudo!", delay: 0.12 },
  ],
]

const LANDING_MS = (120 + WORD_MS) * 0.8

function fire(x: number, angle: number) {
  void confetti({
    particleCount: 70,
    angle,
    spread: 50,
    startVelocity: 62,
    origin: { x, y: 0.95 },
    colors: FOLHA_CONFETTI,
    ticks: 240,
    scalar: 0.9,
    zIndex: 100,
    disableForReducedMotion: true,
  })
}

function subscribeToNothing() {
  return () => {}
}

export function ApprovalCelebration({
  period,
  disciplines,
}: {
  period: SchoolPeriod
  disciplines: number
}) {
  const periodKey = `${period.year}.${period.term}`
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(true)

  const celebrated = useSyncExternalStore(
    subscribeToNothing,
    () => localStorage.getItem(CELEBRATED_KEY) === periodKey,
    () => true,
  )

  useEffect(() => {
    if (celebrated) return

    const cannons = setTimeout(() => {
      fire(0, 62)
      fire(1, 118)
    }, LANDING_MS)

    const echo = setTimeout(() => {
      fire(0, 55)
      fire(1, 125)
    }, LANDING_MS + ECHO_MS)

    const dismiss = setTimeout(() => {
      localStorage.setItem(CELEBRATED_KEY, periodKey)
      setOpen(false)
    }, VISIBLE_MS)

    return () => {
      clearTimeout(cannons)
      clearTimeout(echo)
      clearTimeout(dismiss)
    }
  }, [celebrated, periodKey])

  useEffect(
    () => () => {
      confetti.reset()
    },
    [],
  )

  return (
    <AnimatePresence>
      {open && !celebrated && (
        <motion.div
          key="approval"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: "easeOut" } }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/75 px-6 backdrop-blur-xs"
        >
          <div className="text-center">
            <p className="text-7xl leading-none font-extrabold tracking-tighter text-primary">
              {LINES.map((line) => (
                <span
                  key={line[0].word}
                  className="flex justify-center gap-x-4"
                >
                  {line.map(({ word, delay }) => (
                    <span
                      key={word}
                      className="inline-block overflow-hidden pb-1 align-bottom"
                    >
                      <motion.span
                        className="inline-block"
                        initial={
                          reduceMotion
                            ? { opacity: 0 }
                            : { y: "105%", rotate: 4 }
                        }
                        animate={
                          reduceMotion ? { opacity: 1 } : { y: 0, rotate: 0 }
                        }
                        transition={{
                          duration: WORD_MS / 1000,
                          ease: SNAP,
                          delay: reduceMotion ? 0 : delay,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </p>
            <motion.p
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                ease: SNAP,
                delay: reduceMotion ? 0 : LANDING_MS / 1000,
              }}
              className="mt-5 text-base font-semibold text-pretty text-foreground"
            >
              As {disciplines} disciplinas de {period.year} fecharam com média
              pra passar.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
