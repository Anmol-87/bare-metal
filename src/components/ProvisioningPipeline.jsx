import { motion } from "motion/react";

function ProvisioningPipeline() {
  const stages = [
    {
      number: "01",
      name: "PXE BOOT",
      description: "Physical machine starts from the network.",
    },
    {
      number: "02",
      name: "DHCP",
      description: "Client receives IP configuration and boot information.",
    },
    {
      number: "03",
      name: "TFTP / iPXE",
      description: "Boot environment is delivered to the bare-metal client.",
    },
    {
      number: "04",
      name: "HTTP",
      description: "Large installation resources are delivered efficiently.",
    },
    {
      number: "05",
      name: "UBUNTU AUTOINSTALL",
      description: "Ubuntu is installed automatically and repeatably.",
    },
    {
      number: "06",
      name: "LINUX SERVER",
      description: "The physical machine reboots into the installed OS.",
    },
    {
      number: "07",
      name: "ANSIBLE",
      description: "Post-installation configuration begins automatically.",
    },
    {
      number: "08",
      name: "SNMP + WAZUH",
      description: "Monitoring and security visibility are enabled.",
    },
  ];

  return (
    <section className="pipeline-section" id="pipeline">
      <div className="pipeline-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          03 / PROVISIONING PIPELINE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          From bare metal
          <br />
          <span>to managed infrastructure.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          The provisioning pipeline turns a blank physical machine into a
          configured, monitored, and security-aware Linux server through a
          repeatable sequence of automated stages.
        </motion.p>
      </div>

      <div className="pipeline-flow">
        {stages.map((stage, index) => (
          <div className="pipeline-stage-wrapper" key={stage.number}>
            <motion.div
              className="pipeline-stage"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div className="pipeline-stage-number">{stage.number}</div>

              <div className="pipeline-stage-content">
                <span>STAGE {stage.number}</span>

                <strong>{stage.name}</strong>

                <p>{stage.description}</p>
              </div>

              <div className="pipeline-status">
                <span />
                READY
              </div>
            </motion.div>

            {index < stages.length - 1 && (
              <div className="pipeline-connector">
                <div className="pipeline-line" />

                <motion.div
                  className="pipeline-packet"
                  animate={{
                    y: [0, 38, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.15,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <motion.div
        className="pipeline-summary"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <div className="summary-label">COMPLETE PROVISIONING FLOW</div>

        <div className="summary-flow">
          <span>PROVISION</span>
          <b>→</b>
          <span>CONFIGURE</span>
          <b>→</b>
          <span>MONITOR</span>
          <b>→</b>
          <span>SECURE</span>
        </div>
      </motion.div>
    </section>
  );
}

export default ProvisioningPipeline;
