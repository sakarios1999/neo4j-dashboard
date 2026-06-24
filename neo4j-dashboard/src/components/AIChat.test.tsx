import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "../test/test-utils";
import AIChat from "./AIChat";

describe("AIChat", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the AI Assistant header", () => {
    render(<AIChat />);
    expect(screen.getByText("AI Assistant")).toBeInTheDocument();
  });

  it("shows initial welcome message", () => {
    render(<AIChat />);
    expect(
      screen.getByText(/Hello! I'm your AI assistant/)
    ).toBeInTheDocument();
  });

  it("shows character count indicator", () => {
    render(<AIChat />);
    expect(screen.getByText("0/500")).toBeInTheDocument();
  });

  it("updates character count as user types", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "hello" } });
    expect(screen.getByText("5/500")).toBeInTheDocument();
  });

  it("disables send button when input is empty", () => {
    render(<AIChat />);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("enables send button when input has text", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "hello" } });
    const buttons = screen.getAllByRole("button");
    const sendButton = buttons[buttons.length - 1];
    expect(sendButton).not.toBeDisabled();
  });

  it("adds user message when send is clicked", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "digital transformation" } });
    const buttons = screen.getAllByRole("button");
    const sendButton = buttons[buttons.length - 1];
    fireEvent.click(sendButton);
    expect(screen.getByText("digital transformation")).toBeInTheDocument();
  });

  it("clears input after sending", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "test message" } });
    const buttons = screen.getAllByRole("button");
    const sendButton = buttons[buttons.length - 1];
    fireEvent.click(sendButton);
    expect(input.value).toBe("");
  });

  it("shows typing indicator after sending a message", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "test" } });
    const buttons = screen.getAllByRole("button");
    const sendButton = buttons[buttons.length - 1];
    fireEvent.click(sendButton);
    const dots = document.querySelectorAll(".typing-dot");
    expect(dots.length).toBe(3);
  });

  it("shows AI response after timeout for keyword-matched query", async () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "digital transformation" } });
    const buttons = screen.getAllByRole("button");
    const sendButton = buttons[buttons.length - 1];
    fireEvent.click(sendButton);

    await act(async () => {
      vi.advanceTimersByTime(2500);
    });

    expect(
      screen.getByText(/Digital Transformation initiative/)
    ).toBeInTheDocument();
  });

  it("shows default response for unrecognized query", async () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, {
      target: { value: "something completely random xyz" },
    });
    const buttons = screen.getAllByRole("button");
    const sendButton = buttons[buttons.length - 1];
    fireEvent.click(sendButton);

    await act(async () => {
      vi.advanceTimersByTime(2500);
    });

    expect(
      screen.getByText(/That's an interesting question/)
    ).toBeInTheDocument();
  });

  it("sends message on Enter key press", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "test enter" } });
    fireEvent.keyPress(input, { key: "Enter", charCode: 13 });
    expect(screen.getByText("test enter")).toBeInTheDocument();
  });

  it("does not send on Shift+Enter", () => {
    render(<AIChat />);
    const input = screen.getByPlaceholderText(/Ask about/);
    fireEvent.change(input, { target: { value: "test shift enter" } });
    fireEvent.keyPress(input, { key: "Enter", charCode: 13, shiftKey: true });
    expect(screen.queryByText("test shift enter")).not.toBeInTheDocument();
  });
});
