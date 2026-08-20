import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IncidentResponse from "./components/IncidentResponse";
import Architecture from "./components/Architecture";
import NetworkTopology from "./components/NetworkTopology";
import Components from "./components/Components";
import Milestones from "./components/Milestones";
import Autoinstall from "./components/Autoinstall";
import ProvisioningPipeline from "./components/ProvisioningPipeline";
import AnsibleHandoff from "./components/AnsibleHandoff";
import WazuhSecurity from "./components/WazuhSecurity";
import Monitoring from "./components/Monitoring";
function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <Architecture />
        <NetworkTopology />
        <Components />
        <Milestones />
        <ProvisioningPipeline />
        <Autoinstall />
        <AnsibleHandoff />
        <Monitoring />
        <WazuhSecurity />
        <IncidentResponse />

       
      </main>
    </div>
  );
}

export default App;
