import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatCard from "../components/StatCard";

describe("StatCard component", () => {
  it("should display the card title", () => {
    render(
      <StatCard
        title="Total Revenue"
        value="€12,500"
        change="+12.5%"
        icon="💰"
      />,
    );

    expect(screen.getByText("Total Revenue")).toBeInTheDocument();
  });

  it("should display the card value", () => {
    render(
      <StatCard
        title="Total Revenue"
        value="€12,500"
        change="+12.5%"
        icon="💰"
      />,
    );

    expect(screen.getByText("€12,500")).toBeInTheDocument();
  });

  it("should display the change percentage", () => {
    render(
      <StatCard
        title="Total Revenue"
        value="€12,500"
        change="+12.5%"
        icon="💰"
      />,
    );

    expect(screen.getByText(/12.5%/)).toBeInTheDocument();
  });

  it("should display the icon", () => {
    render(
      <StatCard
        title="Total Revenue"
        value="€12,500"
        change="+12.5%"
        icon="💰"
      />,
    );

    expect(screen.getByText("💰")).toBeInTheDocument();
  });
});
