import { motion } from "motion/react";

function AnsibleHandoff() {
  const tasks = [
    {
      number: "01",
      title: "USERS & PERMISSIONS",
      description: "Create required accounts and apply least-privilege access.",
    },
    {
      number: "02",
      title: "SSH",
      description:
        "Configure secure remote administration for the managed host.",
    },
    {
      number: "03",
      title: "FIREWALL",
      description: "Apply the baseline network access and security rules.",
    },
    {
      number: "04",
      title: "PACKAGES & SERVICES",
      description: "Install and configure the software required by the server.",
    },
    {
      number: "05",
      title: "SECURITY BASELINE",
      description: "Apply standardized hardening and system configuration.",
    },
    {
      number: "06",
      title: "MONITORING",
      description: "Prepare SNMP and security monitoring for the next stage.",
    },
  ];

  return (
    <section className="ansible-section" id="ansible">
      <div className="ansible-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          05 / ANSIBLE HANDOFF
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Provision once.
          <br />
          <span>Configure automatically.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          PXE is responsible for getting Ubuntu onto the physical machine. Once
          SSH becomes available, Ansible takes over and applies the standardized
          server configuration.
        </motion.p>
      </div>

      {/* =========================
          ANSIBLE ARCHITECTURE
      ========================= */}

      <motion.div
        className="ansible-architecture"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Controller */}

        <div className="ansible-node ansible-controller">
          <div className="ansible-node-index">01</div>

          <div className="ansible-node-icon">CTRL</div>

          <div className="ansible-node-info">
            <span>CONTROL NODE</span>

            <strong>ANSIBLE</strong>

            <small>Playbooks + Inventory</small>
          </div>

          <div className="ansible-node-status">
            <span />
            READY
          </div>
        </div>

        {/* Connection */}

        <div className="ansible-connection">
          <div className="ansible-connection-line" />

          <motion.div
            className="ansible-packet"
            animate={{
              x: [0, 170, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <span>SSH / CONFIGURATION</span>
        </div>

        {/* Managed server */}

        <div className="ansible-node ansible-server">
          <div className="ansible-node-index">02</div>

          <div className="ansible-node-icon server-icon">HOST</div>

          <div className="ansible-node-info">
            <span>MANAGED HOST</span>

            <strong>UBUNTU SERVER</strong>

            <small>SSH AVAILABLE</small>
          </div>

          <div className="ansible-node-status">
            <span />
            ONLINE
          </div>
        </div>
      </motion.div>

      {/* =========================
          TASKS
      ========================= */}

      <div className="ansible-tasks">
        {tasks.map((task, index) => (
          <motion.div
            className="ansible-task"
            key={task.number}
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: false,
              amount: 0.2,
            }}
            transition={{
              duration: 0.45,
              delay: index * 0.07,
            }}
          >
            <div className="ansible-task-number">{task.number}</div>

            <div className="ansible-task-content">
              <span>TASK {task.number}</span>

              <strong>{task.title}</strong>

              <p>{task.description}</p>
            </div>

            <div className="ansible-task-status">
              <span />
              APPLY
            </div>
          </motion.div>
        ))}
      </div>

      {/* =========================
          PLAYBOOK
      ========================= */}

      <motion.div
        className="ansible-playbook"
        initial={{
          opacity: 0,
          y: 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: false,
          amount: 0.2,
        }}
      >
        <div className="playbook-header">
          <div>
            <span>PLAYBOOK</span>

            <strong>site.yml</strong>
          </div>

          <div className="playbook-status">
            <span />
            EXECUTION READY
          </div>
        </div>

        <div className="playbook-body">
          <div className="playbook-line">
            <span className="playbook-number">01</span>

            <span className="playbook-key">- hosts:</span>

            <span className="playbook-value">all</span>
          </div>

          <div className="playbook-line">
            <span className="playbook-number">02</span>

            <span className="playbook-key">become:</span>

            <span className="playbook-value">true</span>
          </div>

          <div className="playbook-line">
            <span className="playbook-number">03</span>

            <span className="playbook-key">roles:</span>
          </div>

          <div className="playbook-line playbook-indent">
            <span className="playbook-number">04</span>

            <span className="playbook-string">- baseline</span>
          </div>

          <div className="playbook-line playbook-indent">
            <span className="playbook-number">05</span>

            <span className="playbook-string">- ssh</span>
          </div>

          <div className="playbook-line playbook-indent">
            <span className="playbook-number">06</span>

            <span className="playbook-string">- firewall</span>
          </div>

          <div className="playbook-line playbook-indent">
            <span className="playbook-number">07</span>

            <span className="playbook-string">- monitoring</span>
          </div>
        </div>
      </motion.div>

      {/* =========================
          RESULT
      ========================= */}

      <motion.div
        className="ansible-result"
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: false,
          amount: 0.2,
        }}
      >
        <div className="ansible-result-icon">✓</div>

        <div>
          <span>ANSIBLE HAND-OFF COMPLETE</span>

          <p>
            PXE has completed operating-system provisioning.
            <strong> Ansible now owns the server configuration.</strong>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default AnsibleHandoff;
