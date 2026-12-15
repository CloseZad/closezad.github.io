import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const originalUserAgent = navigator.userAgent;

afterEach(() => {
  Object.defineProperty(navigator, "userAgent", {
    value: originalUserAgent,
    configurable: true,
  });
});

test("plays non-interactive background video on desktop and displays TEKVision experience", async () => {
  const { container } = render(<App />);

  const video = container.querySelector("video.background-video");
  expect(video).toBeInTheDocument();
  expect(video).toHaveAttribute("tabindex", "-1");
  expect(video.muted).toBe(true);
  expect(video.loop).toBe(true);
  expect(video.controls).toBe(false);

  const enterButton = screen.getByRole("button", { name: /enter portfolio/i });
  fireEvent.click(enterButton);

  expect(screen.getByText(/hi, i'm farzad/i)).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /software resume/i })
  ).toBeInTheDocument();

  // Wait for lazy-loaded sections to finish resolving
  expect(await screen.findByText(/my career journey/i)).toBeInTheDocument();
  expect(await screen.findByText(/branchai/i)).toBeInTheDocument();
  expect(await screen.findByText(/assetto corsa/i)).toBeInTheDocument();

  // Verify TEKVision Technologies Inc entry opens with resume details
  const tekvisionButtons = screen.getAllByRole("button", {
    name: /tekvision technologies inc/i,
  });
  fireEvent.click(tekvisionButtons[0]);
  expect(
    screen.getByText(/semantic retrieval pipeline using vector embeddings/i)
  ).toBeInTheDocument();
});

test("renders pure-CSS gradient background instead of video on mobile devices", () => {
  Object.defineProperty(navigator, "userAgent", {
    value:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148",
    configurable: true,
  });

  const { container } = render(<App />);

  expect(container.querySelector("video.background-video")).not.toBeInTheDocument();
  expect(container.querySelector(".gradient-background")).toBeInTheDocument();
});
