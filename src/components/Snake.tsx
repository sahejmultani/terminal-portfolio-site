import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const size = 16;
const dirs: Record<string, number> = {
  ArrowLeft: -1,
  ArrowUp: -size,
  ArrowDown: size,
  ArrowRight: 1,
};
const cells = Array.from({ length: size * size }, (_, i) => i);
const initial = { body: [135, 134, 133], food: 139, dir: 1, status: "Ready" };

export function advance(game: typeof initial, turn: number, random: number) {
  const { body, food } = game;
  const dir = turn === -game.dir ? game.dir : turn;
  const head = body[0] + dir;
  const eating = head === food;
  const rest = eating ? body : body.slice(0, -1);
  const wrapped =
    Math.abs(dir) === 1 &&
    Math.floor(head / size) !== Math.floor(body[0] / size);
  if (head < 0 || head >= cells.length || wrapped || rest.includes(head))
    return { ...game, status: "Game over" };
  const next = [head, ...rest];
  if (!eating) return { ...game, body: next, dir };
  const free = cells.filter((i) => !next.includes(i));
  return {
    dir,
    body: next,
    food: free[Math.floor(random * free.length)] ?? -1,
    status: free.length ? "Playing" : "You won",
  };
}

const Panel = styled.dialog`
  background: ${(p) => p.theme.colors.body};
  color: ${(p) => p.theme.colors.text[100]};
  --mint: ${(p) => p.theme.colors.primary};
  border: 1px solid var(--mint);
  border-radius: 16px;
  width: min(380px, 80vw);
  padding: 18px;
  max-height: 86dvh;
  &::backdrop {
    background: #050b14cc;
    backdrop-filter: blur(6px);
  }
  header,
  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }
  strong {
    color: var(--mint);
  }
  .board {
    width: min(100%, 46dvh);
    margin: 16px auto;
    aspect-ratio: 1;
    display: grid;
    grid-template-columns: repeat(16, 1fr);
    gap: 2px;
  }
  i {
    background: currentColor;
    opacity: 0.07;
    border-radius: 18%;
  }
  i.on {
    background: var(--mint);
    opacity: 0.8;
  }
  i.head {
    opacity: 1;
    box-shadow: 0 0 10px var(--mint);
  }
  i.food {
    opacity: 1;
    background: ${(p) => p.theme.colors.secondary};
    border-radius: 50%;
  }
  button {
    background: transparent;
    color: inherit;
    border: 1px solid currentColor;
    border-radius: 7px;
    cursor: pointer;
    min-height: 44px;
    min-width: 44px;
    font: inherit;
  }
  button:hover,
  button:focus-visible {
    color: var(--mint);
  }
  p {
    margin: 12px 0;
    font-size: 13px;
    line-height: 1.6;
  }
  .pad {
    display: grid;
    grid-template-columns: repeat(3, 48px);
    gap: 5px;
    justify-content: center;
    margin-top: 10px;
  }
  .pad button:first-child {
    grid-column: 2;
  }
  .pad button:nth-child(2) {
    grid-column: 1;
  }
`;

export default function Snake({ exit }: { exit: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [game, setGame] = useState(initial);
  const turn = useRef(1);
  const playing = game.status === "Playing";
  const ended = game.status === "Game over" || game.status === "You won";
  const delay = Math.max(75, 180 - (game.body.length - 3) * 5);
  function toggle() {
    if (ended) turn.current = 1;
    setGame({
      ...(ended ? initial : game),
      status: playing ? "Paused" : "Playing",
    });
  }
  function steer(dir: number) {
    if (ended || dir === -game.dir) return;
    turn.current = dir;
    if (!playing) toggle();
  }
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const pause = () =>
      setGame((g) => (g.status === "Playing" ? { ...g, status: "Paused" } : g));
    window.addEventListener("blur", pause);
    return () => {
      el.close();
      window.removeEventListener("blur", pause);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const direction = turn.current,
        random = Math.random();
      setGame((g) =>
        g.status === "Playing" ? advance(g, direction, random) : g
      );
    }, delay);
    return () => clearInterval(id);
  }, [playing, delay]);
  return (
    <Panel
      ref={dialog}
      aria-label="Snake"
      onCancel={exit}
      onKeyDown={(e) => {
        if (e.key in dirs) {
          e.preventDefault();
          steer(dirs[e.key]);
        }
        if (e.key === " ") {
          e.preventDefault();
          if (!e.repeat) toggle();
        }
      }}
    >
      <header>
        <strong>Snake</strong>
        <span>Score {game.body.length - 3}</span>
        <button onClick={exit}>Exit</button>
      </header>
      <div className="board" aria-hidden="true">
        {cells.map((i) => (
          <i
            key={i}
            className={
              game.food === i
                ? "food"
                : game.body[0] === i
                ? "on head"
                : game.body.includes(i)
                ? "on"
                : ""
            }
          />
        ))}
      </div>
      <footer>
        <span role="status">{game.status}</span>
        <button onClick={toggle}>
          {playing
            ? "Pause"
            : ended
            ? "Restart"
            : game.status === "Ready"
            ? "Start"
            : "Resume"}
        </button>
      </footer>
      <p>
        Eat the dots. Avoid walls and your tail.
        <br />
        Arrows to steer · Space to start/pause · Esc to exit
      </p>
      <div className="pad">
        {["Up", "Left", "Down", "Right"].map((d, i) => (
          <button
            key={d}
            aria-label={d}
            onClick={() => steer(dirs["Arrow" + d])}
          >
            {"↑←↓→"[i]}
          </button>
        ))}
      </div>
    </Panel>
  );
}
