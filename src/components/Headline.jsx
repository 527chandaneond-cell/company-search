import { useRotatingIndex } from '../hooks/useRotatingIndex.js'
import Rotator from './Rotator.jsx'

// Each word is something the search really handles.
const WORDS = ['misspelt', 'half-written', 'outdated', 'abbreviated', 'incomplete']

export default function Headline() {
  const index = useRotatingIndex(WORDS.length, 3000)

  return (
    <h1 className="mt-8 flex justify-center text-[length:clamp(1.45rem,7.2vw,2.75rem)] leading-tight font-bold tracking-tight whitespace-nowrap">
      <span className="sr-only">Find the right company, even when misspelt.</span>
      {/* The box takes the width of the longer line; both lines fill it. */}
      <span aria-hidden="true" className="inline-flex flex-col">
        <span className="text-center">Find the right company</span>
        {/* Slightly smaller, so the longest version is exactly as wide as line 1. */}
        <span className="flex items-center justify-center gap-[0.25em] text-[0.956em]">
          even when
          <Rotator items={WORDS.map((word) => `${word}.`)} index={index} className="text-brand" />
        </span>
      </span>
    </h1>
  )
}
