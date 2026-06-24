import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "../test/test-utils";
import Header from "./Header";

describe("Header", () => {
  it("renders the title", () => {
    render(<Header onToggleAI={vi.fn()} onViewDocument={vi.fn()} />);
    expect(screen.getByText("NDS3 Knowledge Graph")).toBeInTheDocument();
  });

  it("renders the subtitle", () => {
    render(<Header onToggleAI={vi.fn()} onViewDocument={vi.fn()} />);
    expect(
      screen.getByText("Qatar National Development Strategy 2024-2030")
    ).toBeInTheDocument();
  });

  it("renders the AI Assistant button", () => {
    render(<Header onToggleAI={vi.fn()} onViewDocument={vi.fn()} />);
    expect(screen.getByText("AI Assistant")).toBeInTheDocument();
  });

  it("renders the View Document button", () => {
    render(<Header onToggleAI={vi.fn()} onViewDocument={vi.fn()} />);
    expect(screen.getByText("View Document")).toBeInTheDocument();
  });

  it("calls onToggleAI when AI Assistant button is clicked", () => {
    const onToggleAI = vi.fn();
    render(<Header onToggleAI={onToggleAI} onViewDocument={vi.fn()} />);
    fireEvent.click(screen.getByText("AI Assistant"));
    expect(onToggleAI).toHaveBeenCalledTimes(1);
  });

  it("calls onViewDocument when View Document button is clicked", () => {
    const onViewDocument = vi.fn();
    render(<Header onToggleAI={vi.fn()} onViewDocument={onViewDocument} />);
    fireEvent.click(screen.getByText("View Document"));
    expect(onViewDocument).toHaveBeenCalledTimes(1);
  });
});
