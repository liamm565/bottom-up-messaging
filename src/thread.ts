/**
 * One job, two people, one thread.
 * A send is one row. The thread is every row that shares that job and that pair.
 */

export type Row = {
  id: string;
  jobId: string;
  from: string;
  to: string;
  text: string;
};

export function send(rows: Row[], jobId: string, from: string, to: string, text: string): Row[] {
  const note = text.trim();
  if (!jobId || !from || !to || !note) return rows;
  return [...rows, { id: `m${rows.length + 1}`, jobId, from, to, text: note }];
}

export function thread(rows: Row[], jobId: string, a: string, b: string): Row[] {
  return rows.filter(
    (row) =>
      row.jobId === jobId &&
      ((row.from === a && row.to === b) || (row.from === b && row.to === a))
  );
}
