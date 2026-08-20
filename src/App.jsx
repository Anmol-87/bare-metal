import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Architecture from "./components/Architecture";
import NetworkTopology from "./components/NetworkTopology";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />

        <Architecture />

        <NetworkTopology />

        <section id="components" className="placeholder-section">
          <span>03</span>
          <h2>Components</h2>
          <p>Infrastructure components coming next.</p>
        </section>

        <section id="milestones" className="placeholder-section">
          <span>04</span>
          <h2>Implementation Milestones</h2>
          <p>Project roadmap coming next.</p>
        </section>
      </main>
    </div>
  );
}

export default App;
