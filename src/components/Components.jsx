import { motion } from "motion/react";

const components = [
  {
    id: "01",
    name: "Ubuntu Server",
    tag: "CORE",
    description:
      "Dedicated provisioning server with a static IP. Hosts the services required to bootstrap bare-metal machines.",
  },
  {
    id: "02",
    name: "DHCP",
    tag: "NETWORK",
    description:
      "Provides IP configuration and tells PXE clients where to obtain their network boot resources.",
  },
  {
    id: "03",
    name: "TFTP",
    tag: "BOOT",
    description:
      "Delivers the initial PXE boot files required to start the network boot process.",
  },
  {
    id: "04",
    name: "HTTP",
    tag: "TRANSFER",
    description:
      "Serves larger Ubuntu installation and boot resources efficiently over the network.",
  },
  {
    id: "05",
    name: "PXE / iPXE",
    tag: "BOOT",
    description:
      "Starts the network boot environment and transfers control from firmware to the provisioning pipeline.",
  },
  {
    id: "06",
    name: "Autoinstall",
    tag: "INSTALL",
    description:
      "Automates Ubuntu installation so disk, users, networking and SSH configuration can be repeated consistently.",
  },
  {
    id: "07",
    name: "Ansible",
    tag: "CONFIG",
    description:
      "Takes responsibility after first boot and applies users, packages, services, firewall and security configuration.",
  },
  {
    id: "08",
    name: "SNMP",
    tag: "MONITOR",
    description:
      "Provides infrastructure monitoring and makes the provisioned server visible to the monitoring system.",
  },
  {
    id: "09",
    name: "Wazuh",
    tag: "SECURITY",
    description:
      "Adds security monitoring, detection and response capabilities as part of PBL-2.",
  },
];

function Components() {
  return (
    <section className="components-section" id="components">
      <div className="components-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          03 / COMPONENTS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          The infrastructure
          <br />
          <span>behind the pipeline.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          Each component has one responsibility. Together they create a
          repeatable path from an empty physical machine to a configured and
          monitored Linux server.
        </motion.p>
      </div>

      <div className="component-grid">
        {components.map((component, index) => (
          <motion.article
            className="component-card"
            key={component.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ onee: false }}
            transition={{
              duration: 0.45,
              delay: index * 0.06,
            }}
          >
            <div className="component-card-top">
              <span>{component.id}</span>
              <small>{component.tag}</small>
            </div>

            <div className="component-icon">
              <span />
            </div>

            <h3>{component.name}</h3>

            <p>{component.description}</p>

            <div className="component-status">
              <span />
              PIPELINE MODULE
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="pbl-comparison"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ onee: false }}
      >
        <div className="pbl-card pbl-one">
          <div className="pbl-number">PBL-1</div>

          <h3>Provisioning + Management</h3>

          <p>
            PXE + DHCP + TFTP/HTTP + Ubuntu Autoinstall + Ansible + SNMP +
            central bare-metal management.
          </p>

          <div className="pbl-flow">
            <span>PROVISION</span>
            <i>→</i>
            <span>CONFIGURE</span>
            <i>→</i>
            <span>MONITOR</span>
          </div>
        </div>

        <div className="pbl-divider">
          <span>+</span>
        </div>

        <div className="pbl-card pbl-two">
          <div className="pbl-number">PBL-2</div>

          <h3>Security + Response</h3>

          <p>
            Wazuh security monitoring with detection, response, automated
            remediation, isolation, recovery and audit.
          </p>

          <div className="pbl-flow">
            <span>DETECT</span>
            <i>→</i>
            <span>RESPOND</span>
            <i>→</i>
            <span>RECOVER</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Components;
