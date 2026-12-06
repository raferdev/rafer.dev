import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import type { Proof } from '@/config/content/types'
import { Sketch } from '@/components/Sketch'

type PortraitProofProps = OptClassName & {
  proof: Proof
}

const PortraitProof = ({ proof, className }: PortraitProofProps) => (
  <div
    className={cn(
      'relative -rotate-[2.5deg] pl-5 font-hand text-lead leading-[1.15] text-ink-soft',
      className
    )}
  >
    <Sketch
      name="proof-brace"
      className="absolute left-0 top-1 h-[2.9rem] w-3"
    />
    {proof.steps.map((step) => (
      <span key={step} className="block whitespace-nowrap">
        {step}
      </span>
    ))}
    <s aria-hidden="true" className="block w-fit whitespace-nowrap opacity-70">
      {proof.draft}
    </s>
    <span className="text-balance mt-1 block text-ink">
      <span aria-hidden="true">∴ </span>
      {proof.conclusion}
      <span aria-hidden="true" className="ml-1 text-body">
        ∎
      </span>
    </span>
  </div>
)

export { PortraitProof }
