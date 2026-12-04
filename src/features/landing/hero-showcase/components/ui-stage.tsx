"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react"

import { Button } from "@/components/ui/button"
import type { HeroShowcaseMessages } from "@/features/landing/hero-showcase/messages"
import { cn } from "@/lib/utils"

type UiStageProps = {
  messages: HeroShowcaseMessages
  progress: MotionValue<number>
}

type CodeState = {
  count: number
}

type DashboardMotionStyles = {
  designSystem: MotionStyle
  semanticColors: MotionStyle
}

const farCardShadow = "-1rem 3rem 1rem 0rem rgba(0, 0, 0, 0.070588)"
const subtleCardShadow = "0rem 0.0625rem 0.125rem 0rem rgba(0, 0, 0, 0.05)"
const storyProgressScale = 0.79

const subscribeToHydration = () => () => undefined

function toScrollRange([start, end]: [number, number]): [number, number] {
  return [start / storyProgressScale, end / storyProgressScale]
}

const sizeClasses = ["size-4", "size-5", "size-6", "size-7", "size-8"] as const
const swatchClasses = [
  "bg-[var(--stage-primary)]",
  "bg-[var(--stage-secondary)]",
  "bg-[var(--stage-accent)]",
  "bg-[var(--stage-muted)]",
  "bg-[var(--stage-destructive)]",
  "bg-[var(--stage-chart-1)]",
  "bg-[var(--stage-chart-2)]",
  "bg-[var(--stage-chart-3)]",
] as const

function CheckMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-full p-[2px]">
      <path d="m3.5 8 3 3 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function DashboardPreview({
  messages,
  motionStyles,
}: {
  messages: HeroShowcaseMessages
  motionStyles: DashboardMotionStyles
}) {
  return (
    <div className="flex h-full justify-center text-[var(--stage-foreground)]">
      <div className="flex w-[21rem] shrink-0 flex-col gap-6">
        <motion.div
          className="h-[201px] rounded-lg bg-[var(--stage-surface)] p-6 shadow-sm"
          style={motionStyles.designSystem}
        >
          <p className="mb-4 text-sm font-semibold">{messages.stage.responsiveLayout}</p>
          <div className="flex flex-col gap-2">
            {[false, true].map((radioRow) => (
              <div key={String(radioRow)} className="grid grid-cols-5 items-end gap-8">
                {messages.stage.breakpoints.map((size, index) => (
                  <div key={`${radioRow}-${size}`} className="flex flex-col items-center gap-1">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "border border-[var(--stage-border)]",
                        sizeClasses[index],
                        radioRow ? "rounded-full" : "rounded-md",
                      )}
                    >
                      {!radioRow && <CheckMark />}
                    </span>
                    <span className="text-[0.6rem] text-[var(--stage-muted-foreground)]">{size}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="h-[225px] rounded-lg bg-[var(--stage-surface)] p-6 shadow-sm"
          style={motionStyles.semanticColors}
        >
          <p className="mb-4 text-sm font-semibold">{messages.stage.themeTokens}</p>
          <div className="grid grid-cols-4 gap-4">
            {messages.stage.tokens.map((color, index) => (
              <div key={color} className="flex flex-col items-center gap-1">
                <span aria-hidden="true" className={cn("size-10 rounded-md", swatchClasses[index])} />
                <span className="text-[0.6rem] text-[var(--stage-muted-foreground)]">{color}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function useCardExit(
  progress: MotionValue<number>,
  range: [number, number],
  shadow: [string, string],
): MotionStyle {
  const x = useTransform(progress, range, [0, 250], { clamp: true })
  const y = useTransform(progress, range, [0, -800], { clamp: true })
  const boxShadow = useTransform(progress, range, shadow, { clamp: true })

  return { x, y, boxShadow }
}

function CodePreview({ messages, state }: { messages: HeroShowcaseMessages; state: CodeState }) {
  const sourceCode = messages.stage.codeSnippet.slice(0, state.count)
  const isStyled = state.count > messages.stage.codeSnippet.length * 0.7

  return (
    <div className="flex h-full flex-col px-12 py-10 font-mono text-[13px] leading-6">
      <p className="mb-1 italic text-muted-foreground">{messages.stage.codeComment}</p>
      <pre className="min-h-32 whitespace-pre-wrap break-words text-[var(--stage-foreground)]">
        <code className="text-[var(--stage-code-accent)]">{sourceCode}</code>
      </pre>
      <p className="mt-3 italic text-muted-foreground">{messages.stage.resultComment}</p>
      <Button
        type="button"
        size="lg"
        tabIndex={-1}
        disabled
        className={cn(
          "mt-4 w-fit disabled:opacity-100",
          !isStyled && "invisible",
        )}
      >
        {messages.stage.codeButton}
      </Button>
    </div>
  )
}

export function UiStage({ messages, progress }: UiStageProps) {
  const prefersReducedMotion = useReducedMotion()
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  const reducedMotion = hydrated && Boolean(prefersReducedMotion)
  const lastState = useRef<CodeState>({ count: 0 })
  const lastDashboardActive = useRef(true)
  const [codeState, setCodeState] = useState<CodeState>({ count: 0 })
  const [dashboardActive, setDashboardActive] = useState(true)

  const stageRotationRange = toScrollRange([0.07, 0.17])
  const rotateX = useTransform(progress, stageRotationRange, [20, 0], { clamp: true })
  const rotateZ = useTransform(progress, stageRotationRange, [-20, 0], { clamp: true })
  const skewY = useTransform(progress, stageRotationRange, [8, 0], { clamp: true })
  const motionStyles: DashboardMotionStyles = {
    designSystem: useCardExit(
      progress,
      toScrollRange([0, 0.08]),
      [subtleCardShadow, farCardShadow],
    ),
    semanticColors: useCardExit(
      progress,
      toScrollRange([0.04, 0.1]),
      [subtleCardShadow, farCardShadow],
    ),
  }

  useMotionValueEvent(progress, "change", (latest) => {
    const stageProgress = latest * storyProgressScale
    const nextDashboardActive = stageProgress < 0.195

    if (nextDashboardActive !== lastDashboardActive.current) {
      lastDashboardActive.current = nextDashboardActive
      setDashboardActive(nextDashboardActive)
    }

    if (reducedMotion) return

    const length = messages.stage.codeSnippet.length
    let count = 0

    if (stageProgress >= 0.28 && stageProgress < 0.77) {
      count = Math.round(((stageProgress - 0.28) / 0.49) * length)
    } else if (stageProgress >= 0.77) {
      count = length
    }

    if (count !== lastState.current.count) {
      lastState.current = { count }
      setCodeState(lastState.current)
    }
  })

  const reducedState = { count: messages.stage.codeSnippet.length }
  const showDashboard = dashboardActive && !reducedMotion

  return (
    <motion.div
      role="region"
      aria-label={messages.stage.previewLabel}
      className="relative h-[32rem] w-[50rem] shrink origin-top overflow-visible rounded-l-lg bg-[var(--stage-shell)] text-[var(--stage-foreground)] shadow-[-0.05rem_0.1rem_0_#00000014] lg:-right-20 lg:-mr-10"
      style={
        reducedMotion
          ? { rotateX: 0, rotateZ: 0, skewY: 0 }
          : { rotateX, rotateZ, skewY }
      }
    >
      <div className="absolute inset-x-0 top-0 flex h-12 items-center gap-3 px-5">
        <span className="size-3 rounded-full bg-[var(--stage-browser-dot)] opacity-70" />
        <span className="size-3 rounded-full bg-[var(--stage-browser-dot)] opacity-70" />
        <span className="size-3 rounded-full bg-[var(--stage-browser-dot)] opacity-70" />
      </div>

      <motion.div
        aria-hidden={!showDashboard}
        className={cn(
          "absolute inset-x-0 top-12 bottom-0 z-10 overflow-visible",
          !showDashboard && "pointer-events-none",
        )}
        style={reducedMotion ? { opacity: 0 } : undefined}
      >
        <div inert={!showDashboard} className="h-full">
          <DashboardPreview messages={messages} motionStyles={motionStyles} />
        </div>
      </motion.div>

      <motion.div
        aria-hidden={showDashboard}
        className={cn(
          "absolute left-0 right-[7.5rem] top-12 bottom-0 overflow-hidden rounded-bl-lg bg-[var(--stage-shell)]",
          showDashboard && "invisible",
        )}
      >
        <CodePreview messages={messages} state={reducedMotion ? reducedState : codeState} />
      </motion.div>
    </motion.div>
  )
}
