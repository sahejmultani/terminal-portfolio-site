import { expect, it } from "vitest";
import { advance } from "../components/Snake";

const game = { body: [18, 17, 16], food: 19, dir: 1, status: "Playing" };

it("grows on food and places the next dot outside the snake", () => {
  const next = advance(game, 1, 0.07);
  expect(next.body).toEqual([19, 18, 17, 16]);
  expect(next.body).not.toContain(next.food);
});
it("ignores a direct reversal and stops at walls or its own body", () => {
  expect(advance(game, -1, 0).body[0]).toBe(19);
  expect(advance({ ...game, body: [31, 30, 29] }, 1, 0).status).toBe(
    "Game over"
  );
  expect(advance({ ...game, body: [18, 17, 33, 34, 35] }, 16, 0).status).toBe(
    "Game over"
  );
});
