import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProofDashboard } from "../src/components/ProofDashboard";
import { demoProofRuns } from "../src/data/demoProofRuns";

describe("ProofDashboard", () => {
  it("renders proof metrics and realistic evidence links", () => {
    render(<ProofDashboard runs={demoProofRuns} />);

    expect(screen.getByText("Average proof score")).toBeInTheDocument();
    expect(screen.getByText("Client Portal AI Repair")).toBeInTheDocument();
    expect(screen.getAllByText("GitHub evidence")).toHaveLength(3);
    expect(screen.getByText("ANALYTICS_WRITE_KEY in Netlify before production deploy", { exact: false })).toBeInTheDocument();
  });
});

