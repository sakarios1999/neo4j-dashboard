import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "../test/test-utils";
import LeftSidebar from "./LeftSidebar";
import { mockNodes } from "../data/mockNodes";

const defaultProps = {
  onNodeClick: vi.fn(),
  selectedNode: null,
  onFitToView: vi.fn(),
  onTogglePathMode: vi.fn(),
  isPathMode: false,
  nodes: mockNodes,
  onSearch: vi.fn(),
  onFilter: vi.fn(),
};

describe("LeftSidebar", () => {
  it("renders search input", () => {
    render(<LeftSidebar {...defaultProps} />);
    expect(screen.getByPlaceholderText("Search nodes...")).toBeInTheDocument();
  });

  it("renders filter dropdown", () => {
    render(<LeftSidebar {...defaultProps} />);
    expect(screen.getByDisplayValue("All Nodes")).toBeInTheDocument();
  });

  it("renders Fit to View button", () => {
    render(<LeftSidebar {...defaultProps} />);
    expect(screen.getByText("Fit to View")).toBeInTheDocument();
  });

  it("renders Find Path button", () => {
    render(<LeftSidebar {...defaultProps} />);
    expect(screen.getByText("Find Path")).toBeInTheDocument();
  });

  it("calls onSearch when search input changes", () => {
    const onSearch = vi.fn();
    render(<LeftSidebar {...defaultProps} onSearch={onSearch} />);
    const input = screen.getByPlaceholderText("Search nodes...");
    fireEvent.change(input, { target: { value: "test" } });
    expect(onSearch).toHaveBeenCalledWith("test");
  });

  it("calls onFilter when filter is changed", () => {
    const onFilter = vi.fn();
    render(<LeftSidebar {...defaultProps} onFilter={onFilter} />);
    const select = screen.getByDisplayValue("All Nodes");
    fireEvent.change(select, { target: { value: "pillar" } });
    expect(onFilter).toHaveBeenCalledWith("pillar");
  });

  it("calls onFitToView when Fit to View button is clicked", () => {
    const onFitToView = vi.fn();
    render(<LeftSidebar {...defaultProps} onFitToView={onFitToView} />);
    fireEvent.click(screen.getByText("Fit to View"));
    expect(onFitToView).toHaveBeenCalledTimes(1);
  });

  it("calls onTogglePathMode when Find Path button is clicked", () => {
    const onTogglePathMode = vi.fn();
    render(
      <LeftSidebar {...defaultProps} onTogglePathMode={onTogglePathMode} />
    );
    fireEvent.click(screen.getByText("Find Path"));
    expect(onTogglePathMode).toHaveBeenCalledTimes(1);
  });

  it("shows node count in footer", () => {
    render(<LeftSidebar {...defaultProps} />);
    expect(
      screen.getByText(`Nodes: ${mockNodes.length}`)
    ).toBeInTheDocument();
  });

  it("shows highlighted count of 0 when no node selected", () => {
    render(<LeftSidebar {...defaultProps} />);
    expect(screen.getByText("Highlighted: 0")).toBeInTheDocument();
  });

  it("shows highlighted count of 1 when a node is selected", () => {
    render(<LeftSidebar {...defaultProps} selectedNode="some-node" />);
    expect(screen.getByText("Highlighted: 1")).toBeInTheDocument();
  });
});
