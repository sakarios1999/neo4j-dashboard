import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "../test/test-utils";
import WelcomeModal from "./WelcomeModal";

describe("WelcomeModal", () => {
  it("renders nothing when isOpen is false", () => {
    const { container } = render(
      <WelcomeModal isOpen={false} onClose={vi.fn()} />
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders the modal when isOpen is true", () => {
    render(<WelcomeModal isOpen={true} onClose={vi.fn()} />);
    expect(
      screen.getByText("Welcome to NDS3 Knowledge Graph")
    ).toBeInTheDocument();
  });

  it("displays the subtitle", () => {
    render(<WelcomeModal isOpen={true} onClose={vi.fn()} />);
    expect(
      screen.getByText("Qatar National Development Strategy 2024-2030")
    ).toBeInTheDocument();
  });

  it("displays feature cards", () => {
    render(<WelcomeModal isOpen={true} onClose={vi.fn()} />);
    expect(screen.getByText("Interactive Graph")).toBeInTheDocument();
    expect(screen.getByText("Smart Search")).toBeInTheDocument();
    expect(screen.getByText("Path Finding")).toBeInTheDocument();
    expect(screen.getByText("GraphRAG Insights")).toBeInTheDocument();
  });

  it("displays quick tips", () => {
    render(<WelcomeModal isOpen={true} onClose={vi.fn()} />);
    expect(
      screen.getByText("Click any node to view details and relationships")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Use search to find specific pillars or objectives")
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Enable path mode to find connections between nodes"
      )
    ).toBeInTheDocument();
  });

  it("calls onClose when Start Exploring button is clicked", () => {
    const onClose = vi.fn();
    render(<WelcomeModal isOpen={true} onClose={onClose} />);
    fireEvent.click(screen.getByText("Start Exploring"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when X button is clicked", () => {
    const onClose = vi.fn();
    render(<WelcomeModal isOpen={true} onClose={onClose} />);
    const closeButtons = screen.getAllByRole("button");
    // First button is the X close button
    fireEvent.click(closeButtons[0]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
