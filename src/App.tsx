import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Pricing } from "./components/Pricing";
import { ProofDashboard } from "./components/ProofDashboard";
import { ProofPack } from "./components/ProofPack";
import { UseCases } from "./components/UseCases";
import { WaitlistForm } from "./components/WaitlistForm";
import { demoProofRuns } from "./data/demoProofRuns";

export default function App() {
  return (
    <>
      <Hero featuredRun={demoProofRuns[0]} />
      <main>
        <ProofDashboard runs={demoProofRuns} />
        <ProofPack run={demoProofRuns[0]} />
        <UseCases />
        <Pricing />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  );
}

