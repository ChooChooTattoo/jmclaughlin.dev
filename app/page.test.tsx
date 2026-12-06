import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("profile page", () => {
  it("shows Joe's name as the top-level heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Joe McLaughlin" }),
    ).toBeInTheDocument();
  });

  it("has a primary navigation landmark outside the main content", () => {
    render(<Home />);

    const nav = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(screen.getByRole("main")).not.toContainElement(nav);
  });
});
