import { useState } from "react";
import { algorithms, schedule } from "./schedule";

const example = [
  { arrival: 0, total: 8 },
  { arrival: 1, total: 4 },
  { arrival: 2, total: 9 },
  { arrival: 3, total: 5 },
];

const clamp = (value, low, high) =>
  Math.min(high, Math.max(low, Math.floor(Number(value)) || low));

export default function Scheduler() {
  const [processes, setProcesses] = useState(example);
  const [algorithm, setAlgorithm] = useState("fifo");
  const { table, slices, end, average } = schedule(processes, algorithm);

  function change(index, field, value) {
    setProcesses(
      processes.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    );
  }

  return (
    <div className="demo">
      <p className="demo-note">
        Pick a method, change the numbers, and see who gets the CPU and when.
        This is a browser version of my C program.
      </p>
      <div className="choice-row" role="group" aria-label="Scheduling method">
        {Object.entries(algorithms).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="choice"
            aria-pressed={algorithm === id}
            onClick={() => setAlgorithm(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="timeline" aria-hidden="true">
        {slices.map((slice) => (
          <div
            key={slice.from}
            className={`slice slice-${slice.id}`}
            style={{
              left: `${(slice.from / end) * 100}%`,
              width: `${((slice.to - slice.from) / end) * 100}%`,
            }}
          >
            P{slice.id}
          </div>
        ))}
      </div>
      <div className="timeline-ends" aria-hidden="true">
        <span>0</span>
        <span>{end} cycles</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Process</th>
              <th>Arrival</th>
              <th>Cycles</th>
              <th>Start</th>
              <th>End</th>
              <th>Turnaround</th>
            </tr>
          </thead>
          <tbody>
            {table.map((p, i) => (
              <tr key={p.id}>
                <th scope="row">P{p.id}</th>
                <td>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    aria-label={`Arrival of process ${p.id}`}
                    value={p.arrival}
                    onChange={(e) =>
                      change(i, "arrival", clamp(e.target.value, 0, 50))
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    aria-label={`Cycles for process ${p.id}`}
                    value={p.total}
                    onChange={(e) =>
                      change(i, "total", clamp(e.target.value, 1, 50))
                    }
                  />
                </td>
                <td>{p.start}</td>
                <td>{p.end}</td>
                <td>{p.turnaround}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p aria-live="polite">Average turnaround: {average.toFixed(2)} cycles</p>
      <div className="choice-row">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={processes.length >= 6}
          onClick={() =>
            setProcesses([...processes, { arrival: processes.length, total: 3 }])
          }
        >
          Add a process
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={processes.length <= 1}
          onClick={() => setProcesses(processes.slice(0, -1))}
        >
          Remove the last
        </button>
      </div>
    </div>
  );
}
