import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("home route", () => {
  it("renders the real profile", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Joe McLaughlin" }),
    ).toBeInTheDocument();
  });
});
