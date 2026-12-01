import { nextStep } from './cycle.ts';
import { messagePath } from './listing.ts';
import { send, thread } from './thread.ts';

let rows = send([], 'job-porch', 'Alex', 'Jordan', 'The rail is loose.');
rows = send(rows, 'job-porch', 'Jordan', 'Alex', 'I can look tomorrow.');
rows = send(rows, 'job-other', 'Alex', 'Sam', 'Different job.');

const porch = thread(rows, 'job-porch', 'Alex', 'Jordan');
const done = new Set(['Message', 'Chat'] as const);

console.log(`porch thread: ${porch.length} notes`);
console.log(`other job stayed out: ${porch.every((row) => row.jobId === 'job-porch')}`);
console.log(`next step: ${nextStep(done)}`);
console.log(`path: ${messagePath('job-porch')}`);
