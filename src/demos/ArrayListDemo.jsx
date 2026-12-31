import { useState } from "react";

const START = 4;
const MOST = 32;
const empty = { items: [], capacity: START, next: 1, said: "Empty, with room for 4." };

export default function ArrayListDemo() {
  const [list, setList] = useState(empty);
  const { items, capacity, next, said } = list;
  const full = items.length === MOST;

  function insert(index) {
    const grows = items.length === capacity;
    const shifted = items.length - index;
    setList({
      items: [...items.slice(0, index), next, ...items.slice(index)],
      capacity: grows ? capacity * 2 : capacity,
      next: next + 1,
      said: [
        grows && `Out of room, so it copied ${items.length} items into an array of ${capacity * 2}.`,
        `Added ${next} at index ${index}.`,
        shifted > 0 && `Moved ${shifted} over to make space.`,
      ]
        .filter(Boolean)
        .join(" "),
    });
  }

  function remove(index) {
    const shifted = items.length - index - 1;
    setList({
      ...list,
      items: items.filter((_, i) => i !== index),
      said: `Removed ${items[index]} from index ${index}.${shifted > 0 ? ` Moved ${shifted} back to close the gap.` : ""}`,
    });
  }

  return (
    <div className="demo">
      <p className="demo-note">
        Each box is a slot in the array underneath the list. Click a number to
        remove it. This is a browser version of my Java class, starting with
        room for 4 so it fills up quickly.
      </p>
      <div className="slots">
        {Array.from({ length: capacity }, (_, i) =>
          i < items.length ? (
            <button
              key={i}
              type="button"
              className="slot slot-used"
              aria-label={`Remove ${items[i]} at index ${i}`}
              onClick={() => remove(i)}
            >
              {items[i]}
            </button>
          ) : (
            <span key={i} className="slot" />
          ),
        )}
      </div>
      <p>
        Size {items.length}, capacity {capacity}
      </p>
      <p aria-live="polite">{said}</p>
      <div className="choice-row">
        <button
          type="button"
          className="btn btn-primary"
          disabled={full}
          onClick={() => insert(items.length)}
        >
          Add to the end
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={full}
          onClick={() => insert(0)}
        >
          Add to the front
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setList(empty)}
        >
          Start over
        </button>
      </div>
    </div>
  );
}
