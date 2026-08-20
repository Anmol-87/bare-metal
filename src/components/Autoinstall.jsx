import { motion } from "motion/react";

function Autoinstall() {
  const steps = [
    {
      number: "01",
      title: "PXE BOOT",
      text: "The physical machine receives its network configuration and starts the Ubuntu boot environment.",
    },
    {
      number: "02",
      title: "AUTOINSTALL CONFIG",
      text: "Ubuntu reads the unattended installation configuration and begins the deployment automatically.",
    },
    {
      number: "03",
      title: "DISK SETUP",
      text: "The target disk is partitioned and prepared according to the predefined installation policy.",
    },
    {
      number: "04",
      title: "USER + NETWORK",
      text: "The hostname, network configuration, user account, SSH access, and system settings are applied.",
    },
    {
      number: "05",
      title: "INSTALLATION",
      text: "Ubuntu installs the required packages and writes the operating system to the physical disk.",
    },
    {
      number: "06",
      title: "REBOOT",
      text: "The machine reboots from the local disk and becomes available for automated configuration.",
    },
  ];

  return (
    <section className="autoinstall-section" id="autoinstall">
      <div className="autoinstall-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          04 / UBUNTU AUTOINSTALL
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          One configuration.
          <br />
          <span>Every machine.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Ubuntu Autoinstall removes repetitive installation work by turning the
          operating-system deployment into a predefined, unattended process.
        </motion.p>
      </div>

      <div className="autoinstall-console">
        <motion.div
          className="console-window"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="console-top">
            <div className="console-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="console-title">ubuntu-autoinstall.yaml</div>

            <div className="console-status">CONFIG READY</div>
          </div>

          <div className="console-body">
            <div className="code-line">
              <span className="line-number">01</span>
              <span className="yaml-key">#cloud-config</span>
            </div>

            <div className="code-line">
              <span className="line-number">02</span>
              <span>
                <span className="yaml-key">autoinstall:</span>
              </span>
            </div>

            <div className="code-line indent-1">
              <span className="line-number">03</span>
              <span>
                <span className="yaml-key">version:</span>{" "}
                <span className="yaml-value">1</span>
              </span>
            </div>

            <div className="code-line indent-1">
              <span className="line-number">04</span>
              <span>
                <span className="yaml-key">identity:</span>
              </span>
            </div>

            <div className="code-line indent-2">
              <span className="line-number">05</span>
              <span>
                <span className="yaml-key">hostname:</span>{" "}
                <span className="yaml-string">pxe-client</span>
              </span>
            </div>

            <div className="code-line indent-2">
              <span className="line-number">06</span>
              <span>
                <span className="yaml-key">username:</span>{" "}
                <span className="yaml-string">admin</span>
              </span>
            </div>

            <div className="code-line indent-1">
              <span className="line-number">07</span>
              <span>
                <span className="yaml-key">ssh:</span>
              </span>
            </div>

            <div className="code-line indent-2">
              <span className="line-number">08</span>
              <span>
                <span className="yaml-key">install-server:</span>{" "}
                <span className="yaml-value">true</span>
              </span>
            </div>

            <div className="code-line indent-1">
              <span className="line-number">09</span>
              <span>
                <span className="yaml-key">storage:</span>{" "}
                <span className="yaml-string">direct</span>
              </span>
            </div>

            <div className="code-line indent-1">
              <span className="line-number">10</span>
              <span>
                <span className="yaml-key">packages:</span>
              </span>
            </div>

            <div className="code-line indent-2">
              <span className="line-number">11</span>
              <span>
                <span className="yaml-string">- openssh-server</span>
              </span>
            </div>

            <div className="code-line indent-2">
              <span className="line-number">12</span>
              <span>
                <span className="yaml-string">- python3</span>
              </span>
            </div>

            <motion.div
              className="console-cursor"
              animate={{
                opacity: [1, 0, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
          </div>

          <div className="console-footer">
            <span>FORMAT: YAML</span>
            <span>MODE: UNATTENDED</span>
            <span>STATUS: READY</span>
          </div>
        </motion.div>
      </div>

      <div className="autoinstall-steps">
        {steps.map((step, index) => (
          <motion.div
            className="autoinstall-step"
            key={step.number}
            initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.06,
            }}
          >
            <div className="autoinstall-step-number">{step.number}</div>

            <div className="autoinstall-step-content">
              <span>STEP {step.number}</span>

              <strong>{step.title}</strong>

              <p>{step.text}</p>
            </div>

            {index < steps.length - 1 && (
              <div className="autoinstall-step-line" />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="autoinstall-result"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <div className="result-icon">✓</div>

        <div>
          <span>INSTALLATION COMPLETE</span>

          <p>
            The machine is now ready for the next stage:
            <strong> SSH hand-off to Ansible.</strong>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default Autoinstall;
