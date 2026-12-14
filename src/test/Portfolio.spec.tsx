import { expect, it } from "vitest";
import App from "../App";
import { render, screen, userEvent } from "../utils/test-utils";
import { projects } from "../projects";

it("switches views, remembers the preference and preserves terminal history", async () => {
  const user = userEvent.setup();
  localStorage.removeItem("portfolio-mode");
  const firstVisit = render(<App />);
  expect(await screen.findByRole("main")).toBeVisible();
  await user.click(screen.getByRole("button", { name: /Terminal/ }));
  firstVisit.unmount();
  const app = render(<App />);
  const input = await screen.findByTitle("terminal-input");
  expect(input).toBeVisible();
  await user.type(input, "whoami{enter}gui{enter}");
  expect(
    screen
      .getAllByRole("article")
      .map((card) => card.querySelector("h3")?.textContent)
  ).toEqual([
    "Anthara Rewards",
    "Vehicle ECU Diagnostics",
    "AeroGrow",
    "RouteIQ",
    "Freelance Art Storefront",
  ]);
  await user.click(screen.getByRole("button", { name: /All .* projects/ }));
  expect(screen.getAllByRole("article")).toHaveLength(projects.length);
  await user.click(screen.getByRole("button", { name: "Mobile" }));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  await user.click(screen.getByText("Engineering details"));
  expect(screen.getByText("Architecture")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "Use light theme" }));
  expect(screen.getByRole("button", { name: "Use dark theme" })).toBeVisible();
  await user.click(screen.getByRole("button", { name: /Terminal/ }));
  expect(screen.getByTestId("latest-output")).toHaveTextContent("visitor");
  await user.click(screen.getByRole("button", { name: /Switch to GUI/ }));
  app.unmount();
  render(<App />);
  expect(await screen.findByRole("main")).toBeVisible();
  await user.click(screen.getByRole("button", { name: /Terminal/ }));
  expect(screen.getByTitle("terminal-input")).toBeVisible();
});
