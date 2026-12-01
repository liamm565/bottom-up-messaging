/** The thread moves one step at a time. The next missing step is the one to do. */

export const STEPS = ['Message', 'Chat', 'Project', 'Photos', 'Finish', 'Review', 'Discover'] as const;

export type Step = (typeof STEPS)[number];

export function nextStep(done: ReadonlySet<Step>): Step | null {
  return STEPS.find((step) => !done.has(step)) ?? null;
}
