import { motion } from "motion/react";

function WazuhSecurity() {
  const events = [
    {
      time: "14:32:08",
      type: "AUTH",
      message: "SSH authentication attempt detected",
      severity: "LOW",
    },
    {
      time: "14:28:41",
      type: "FILE",
      message: "Configuration file modified",
      severity: "MEDIUM",
    },
    {
      time: "14:21:17",
      type: "SYSTEM",
      message: "Unexpected process detected",
      severity: "HIGH",
    },
  ];

  return (
    <section className="wazuh-section" id="security">
      {/* =========================
          HEADER
      ========================= */}

      <div className="wazuh-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          07 / SECURITY MONITORING
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Detect what
          <br />
          <span>shouldn't be there.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Wazuh extends the provisioning pipeline into security monitoring.
          Agents report events from provisioned machines so suspicious activity
          can be detected, analyzed, and acted upon.
        </motion.p>
      </div>

      {/* =========================
          SECURITY CONSOLE
      ========================= */}

      <motion.div
        className="wazuh-console"
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: false,
          amount: 0.15,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        {/* Console Header */}

        <div className="wazuh-console-header">
          <div className="wazuh-console-title">
            <span className="wazuh-logo">W</span>

            <div>
              <span>SECURITY OPERATIONS</span>
              <strong>WAZUH MANAGER</strong>
            </div>
          </div>

          <div className="wazuh-live">
            <span />
            MONITORING
          </div>
        </div>

        {/* =========================
            AGENT STATUS
        ========================= */}

        <div className="wazuh-agent">
          <div className="agent-identity">
            <div className="agent-icon">AG</div>

            <div>
              <span>WAZUH AGENT</span>

              <strong>UBUNTU-PXE-001</strong>

              <small>192.168.50.10</small>
            </div>
          </div>

          <div className="agent-status">
            <span />
            ACTIVE
          </div>
        </div>

        {/* =========================
            SECURITY METRICS
        ========================= */}

        <div className="security-metrics">
          <div className="security-metric">
            <span>TOTAL EVENTS</span>

            <strong>12,842</strong>

            <small>LAST 24 HOURS</small>
          </div>

          <div className="security-metric">
            <span>ALERTS</span>

            <strong>27</strong>

            <small>REQUIRES REVIEW</small>
          </div>

          <div className="security-metric danger">
            <span>HIGH SEVERITY</span>

            <strong>03</strong>

            <small>DETECTED EVENTS</small>
          </div>

          <div className="security-metric">
            <span>AGENTS</span>

            <strong>04</strong>

            <small>ONLINE</small>
          </div>
        </div>

        {/* =========================
            EVENT STREAM
        ========================= */}

        <div className="wazuh-events">
          <div className="events-header">
            <div>
              <span>SECURITY EVENT STREAM</span>
              <strong>LIVE EVENTS</strong>
            </div>

            <div className="event-indicator">
              <span />
              LIVE
            </div>
          </div>

          <div className="event-list">
            {events.map((event, index) => (
              <motion.div
                className="security-event"
                key={event.time}
                initial={{
                  opacity: 0,
                  x: -15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: false,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
              >
                <div className="event-time">{event.time}</div>

                <div className="event-type">{event.type}</div>

                <div className="event-message">{event.message}</div>

                <div
                  className={`event-severity ${event.severity.toLowerCase()}`}
                >
                  {event.severity}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* =========================
            THREAT TIMELINE
        ========================= */}

        <div className="threat-timeline">
          <div className="timeline-header">
            <span>THREAT ACTIVITY</span>

            <strong>LAST 24 HOURS</strong>
          </div>

          <div className="timeline">
            <div className="timeline-line" />

            <div className="timeline-event timeline-low">
              <span />
              <small>08:15</small>
            </div>

            <div className="timeline-event timeline-medium">
              <span />
              <small>11:42</small>
            </div>

            <div className="timeline-event timeline-high">
              <span />
              <small>14:21</small>
            </div>

            <div className="timeline-event timeline-medium">
              <span />
              <small>17:08</small>
            </div>
          </div>
        </div>
      </motion.div>

      {/* =========================
          SECURITY PIPELINE
      ========================= */}

      <motion.div
        className="security-flow"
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
        <div className="security-flow-step">
          <span>01</span>

          <strong>DETECT</strong>

          <small>Security event</small>
        </div>

        <div className="security-flow-line">
          <motion.div
            animate={{
              left: ["0%", "100%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        <div className="security-flow-step">
          <span>02</span>

          <strong>ANALYZE</strong>

          <small>Wazuh rules</small>
        </div>

        <div className="security-flow-line">
          <motion.div
            animate={{
              left: ["0%", "100%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "linear",
              delay: 0.6,
            }}
          />
        </div>

        <div className="security-flow-step">
          <span>03</span>

          <strong>RESPOND</strong>

          <small>Automated action</small>
        </div>
      </motion.div>

      {/* =========================
          SECURITY STATUS
      ========================= */}

      <motion.div
        className="security-status"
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
        <div className="security-status-icon">!</div>

        <div>
          <span>SECURITY LAYER ACTIVE</span>

          <p>
            Wazuh continuously monitors provisioned infrastructure and provides
            the foundation for detection, response, remediation, isolation, and
            recovery in PBL-2.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default WazuhSecurity;
