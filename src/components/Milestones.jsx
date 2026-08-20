import { motion } from "motion/react";

const milestones = [
  {
    id: "01",
    title: "PXE Connectivity",
    description:
      "A bare-metal machine receives an IP address from DHCP and can reach the PXE server.",
    command: "DHCP → PXE SERVER",
  },
  {
    id: "02",
    title: "Network Boot",
    description:
      "The physical machine successfully loads the PXE or iPXE boot environment.",
    command: "UEFI → PXE → BOOTLOADER",
  },
  {
    id: "03",
    title: "Ubuntu Installer",
    description:
      "PXE successfully starts the Ubuntu Server installation environment.",
    command: "PXE → TFTP / HTTP → INSTALLER",
  },
  {
    id: "04",
    title: "OS Installation",
    description: "Ubuntu is installed successfully onto the physical machine.",
    command: "INSTALLER → DISK → UBUNTU",
  },
  {
    id: "05",
    title: "Autoinstall",
    description:
      "The installation becomes unattended and repeatable using an Autoinstall configuration.",
    command: "AUTOINSTALL → REPEATABLE DEPLOYMENT",
  },
  {
    id: "06",
    title: "SSH Hand-Off",
    description:
      "The newly installed server boots and becomes reachable through SSH.",
    command: "UBUNTU → SSH → SERVER READY",
  },
  {
    id: "07",
    title: "Ansible",
    description:
      "Ansible automatically applies users, packages, services, firewall rules and security configuration.",
    command: "SSH → ANSIBLE → CONFIGURED",
  },
  {
    id: "08",
    title: "SNMP Monitoring",
    description:
      "The provisioned server becomes visible to infrastructure monitoring.",
    command: "SERVER → SNMP → MONITORING",
  },
  {
    id: "09",
    title: "Wazuh",
    description:
      "Security monitoring is added through the Wazuh agent as part of PBL-2.",
    command: "SERVER → WAZUH → SECURITY",
  },
  {
    id: "10",
    title: "Automated Response",
    description:
      "Detection, response, remediation, recovery and verification complete the automation pipeline.",
    command: "DETECT → RESPOND → RECOVER",
  },
];

function Milestones() {
  return (
    <section className="milestones-section" id="milestones">
      <div className="milestones-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          04 / IMPLEMENTATION
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Build it
          <br />
          <span>one milestone at a time.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The implementation is intentionally incremental. Validate each layer
          before introducing the next automation stage.
        </motion.p>
      </div>

      <div className="milestone-timeline">
        <div className="timeline-line" />

        {milestones.map((milestone, index) => (
          <motion.article
            className={`milestone ${
              index % 2 === 0 ? "milestone-left" : "milestone-right"
            }`}
            key={milestone.id}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -35 : 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.05,
            }}
          >
            <div className="milestone-card">
              <div className="milestone-top">
                <span>{milestone.id}</span>

                <small>
                  {index < 5
                    ? "PBL-1 / PROVISION"
                    : index < 8
                      ? "PBL-1 / MANAGEMENT"
                      : "PBL-2 / SECURITY"}
                </small>
              </div>

              <h3>{milestone.title}</h3>

              <p>{milestone.description}</p>

              <div className="milestone-command">
                <span>$</span>
                {milestone.command}
              </div>
            </div>

            <div className="milestone-node">
              <span />
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="final-goal"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="final-goal-label">FINAL GOAL</div>

        <div className="final-goal-flow">
          <span>PROVISION</span>
          <i>→</i>
          <span>CONFIGURE</span>
          <i>→</i>
          <span>MONITOR</span>
          <i>→</i>
          <span>DETECT</span>
          <i>→</i>
          <span>RESPOND</span>
          <i>→</i>
          <span>RECOVER</span>
          <i>→</i>
          <span>VERIFY</span>
          <i>→</i>
          <span>AUDIT</span>
        </div>
      </motion.div>
    </section>
  );
}

export default Milestones;
