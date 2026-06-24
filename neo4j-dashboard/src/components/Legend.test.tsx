import { describe, it, expect } from "vitest";
import { render, screen } from "../test/test-utils";
import Legend from "./Legend";

describe("Legend", () => {
  it("renders the Legend title", () => {
    render(<Legend />);
    expect(screen.getByText("Legend")).toBeInTheDocument();
  });

  it("renders all node types", () => {
    render(<Legend />);
    expect(screen.getByText("Root")).toBeInTheDocument();
    expect(screen.getByText("Pillar")).toBeInTheDocument();
    expect(screen.getByText("Objective")).toBeInTheDocument();
    expect(screen.getByText("Initiative")).toBeInTheDocument();
  });

  it("renders colored indicators for each type", () => {
    const { container } = render(<Legend />);
    const colorDots = container.querySelectorAll(".rounded-full");
    expect(colorDots.length).toBe(4);
  });
});
