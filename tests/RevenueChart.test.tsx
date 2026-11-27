import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import RevenueChart from "../components/RevenueChart";

describe("RevenueChart component", () => {
  afterEach(() => {
    cleanup();
  });

  it("should display the chart title and description", () => {
    render(<RevenueChart data={[]} />);

    expect(screen.getByText("Revenue Overview")).toBeInTheDocument();
    expect(screen.getByText("Monthly revenue performance")).toBeInTheDocument();
  });

  it("should display all provided months", () => {
    const data = [
      { month: "Jan", amount: 1200 },
      { month: "Feb", amount: 1800 },
      { month: "Mar", amount: 900 },
    ];

    render(<RevenueChart data={data} />);

    expect(screen.getByText("Jan")).toBeInTheDocument();
    expect(screen.getByText("Feb")).toBeInTheDocument();
    expect(screen.getByText("Mar")).toBeInTheDocument();
  });

  it("should show the correct revenue in the bar tooltip", () => {
    const data = [{ month: "Jan", amount: 1200 }];

    const { container } = render(<RevenueChart data={data} />);

    expect(
      container.querySelector('[title="Jan: €1,200"]'),
    ).toBeInTheDocument();
  });

  it("should show an empty state when there is no revenue", () => {
    render(
      <RevenueChart
        data={[
          { month: "Jan", amount: 0 },
          { month: "Feb", amount: 0 },
        ]}
      />,
    );

    expect(
      screen.getByText("No completed revenue recorded this year yet."),
    ).toBeInTheDocument();
  });

  it("should not show the empty state when revenue exists", () => {
    render(
      <RevenueChart
        data={[
          { month: "Jan", amount: 1200 },
          { month: "Feb", amount: 0 },
        ]}
      />,
    );

    expect(
      screen.queryByText("No completed revenue recorded this year yet."),
    ).not.toBeInTheDocument();
  });
});
