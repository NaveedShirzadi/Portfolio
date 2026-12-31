export const algorithms = {
  fifo: "First in, first out",
  sjf: "Shortest job first",
  srt: "Shortest remaining time",
};

function lowest(list, value) {
  return list.reduce(
    (best, item) => (best && value(best) <= value(item) ? best : item),
    null,
  );
}

export function schedule(processes, algorithm) {
  const table = processes.map((p, i) => ({ ...p, id: i + 1, left: p.total }));
  const slices = [];
  let time = 0;

  function run(process, cycles) {
    process.start ??= time;
    const last = slices.at(-1);
    if (last?.id === process.id && last.to === time) last.to += cycles;
    else slices.push({ id: process.id, from: time, to: time + cycles });
    time += cycles;
    process.left -= cycles;
    if (process.left === 0) {
      process.end = time;
      process.turnaround = time - process.arrival;
    }
  }

  for (;;) {
    const waiting = table.filter((p) => p.left > 0);
    if (waiting.length === 0) break;
    const arrived = waiting.filter((p) => p.arrival <= time);
    if (arrived.length === 0) {
      time = Math.min(...waiting.map((p) => p.arrival));
      continue;
    }
    if (algorithm === "fifo") {
      const next = lowest(arrived, (p) => p.arrival);
      run(next, next.left);
    } else if (algorithm === "sjf") {
      const next = lowest(arrived, (p) => p.total);
      run(next, next.left);
    } else {
      run(
        lowest(arrived, (p) => p.left),
        1,
      );
    }
  }

  return {
    table,
    slices,
    end: time,
    average: table.reduce((sum, p) => sum + p.turnaround, 0) / table.length,
  };
}
