import { motion } from "motion/react";

const stages = [
  {
    number: "01",
    name: "DHCP",
    description: "Provides IP configuration and network boot information.",
    type: "NETWORK",
  },
  {
    number: "02",
    name: "PXE / iPXE",
    description:
      "Starts the network boot environment on the bare-metal client.",
    type: "BOOT",
  },
  {
    number: "03",
    name: "TFTP",
    description: "Delivers the initial PXE boot files to the client.",
    type: "TRANSFER",
  },
  {
    number: "04",
    name: "HTTP",
    description: "Delivers larger Ubuntu installation resources efficiently.",
    type: "TRANSFER",
  },
  {
    number: "05",
    name: "AUTOINSTALL",
    description:
      "Installs Ubuntu automatically using a repeatable configuration.",
    type: "INSTALL",
  },
  {
    number: "06",
    name: "ANSIBLE",
    description: "Configures the installed Linux server after first boot.",
    type: "CONFIG",
  },
];

function Architecture() {
  return (
    <section className="architecture-section" id="architecture">
      <div className="section-heading">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          01 / SYSTEM ARCHITECTURE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          From bare metal
          <br />
          <span>to managed server.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          The PXE server acts as the first stage of the provisioning pipeline. A
          physical machine boots from the network, receives its configuration,
          installs Ubuntu automatically, and is then handed over to Ansible.
        </motion.p>
      </div>

      <div className="architecture-flow">
        <motion.div
          className="flow-start"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ onee: false }}
        >
          <span className="flow-index">00</span>
          <strong>BARE METAL</strong>
          <small>NEW CLIENT</small>
        </motion.div>

        <div className="flow-line-main" />

        {stages.map((stage, index) => (
          <div className="architecture-stage" key={stage.name}>
            <motion.div
              className="stage-connector"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ onee: false }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            />

            <motion.div
              className="stage-card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ onee: false }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="stage-top">
                <span>{stage.number}</span>
                <small>{stage.type}</small>
              </div>

              <h3>{stage.name}</h3>

              <p>{stage.description}</p>

              <div className="stage-indicator">
                <span />
                READY
              </div>
            </motion.div>
          </div>
        ))}

        <motion.div
          className="flow-end"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ onee: false }}
        >
          <span className="flow-index">07</span>
          <strong>LINUX SERVER</strong>
          <small>READY FOR MANAGEMENT</small>
        </motion.div>
      </div>

      <motion.div
        className="architecture-result"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ onee: false }}
      >
        <div>
          <span className="result-label">POST-PROVISIONING</span>
          <h3>Configuration + Monitoring</h3>
        </div>

        <div className="result-services">
          <div>
            <span className="service-dot" />
            ANSIBLE
          </div>

          <div>
            <span className="service-dot" />
            SNMP
          </div>

          <div>
            <span className="service-dot" />
            WAZUH
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Architecture;
