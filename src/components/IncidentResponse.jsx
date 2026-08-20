import { motion } from "motion/react";

function IncidentResponse() {
  const stages = [
    {
      number: "01",
      title: "DETECT",
      description: "Security event detected",
      status: "EVENT",
    },
    {
      number: "02",
      title: "ANALYZE",
      description: "Threat classified",
      status: "ANALYSIS",
    },
    {
      number: "03",
      title: "RESPOND",
      description: "Response triggered",
      status: "ACTION",
    },
    {
      number: "04",
      title: "REMEDIATE",
      description: "Issue corrected",
      status: "FIX",
    },
    {
      number: "05",
      title: "RECOVER",
      description: "Service restored",
      status: "RESTORED",
    },
    {
      number: "06",
      title: "VERIFY",
      description: "System validated",
      status: "VERIFIED",
    },
    {
      number: "07",
      title: "AUDIT",
      description: "Event recorded",
      status: "LOGGED",
    },
  ];

  return (
    <section className="incident-section" id="incident-response">
      {/* =========================
          HEADER
      ========================= */}

      <div className="incident-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          08 / INCIDENT RESPONSE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Detect.
          <br />
          <span>Respond. Recover.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          The final layer closes the automation loop. Security events are
          detected, analyzed, acted upon, remediated, and verified so the
          infrastructure can return to a known-good state.
        </motion.p>
      </div>

      {/* =========================
          INCIDENT CONSOLE
      ========================= */}

      <motion.div
        className="incident-console"
        initial={{
          opacity: 0,
          y: 35,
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
        {/* Console header */}

        <div className="incident-console-header">
          <div>
            <span>INCIDENT RESPONSE ENGINE</span>

            <strong>AUTOMATED RECOVERY PIPELINE</strong>
          </div>

          <div className="incident-live">
            <span />
            SYSTEM READY
          </div>
        </div>

        {/* =========================
            INCIDENT STATUS
        ========================= */}

        <div className="incident-status">
          <div className="incident-status-icon">!</div>

          <div className="incident-status-content">
            <span>SIMULATED SECURITY INCIDENT</span>

            <strong>UNAUTHORIZED PROCESS DETECTED</strong>

            <small>Host: ubuntu-pxe-001 · 192.168.50.10</small>
          </div>

          <div className="incident-severity">
            <span>SEVERITY</span>

            <strong>HIGH</strong>
          </div>
        </div>

        {/* =========================
            RESPONSE PIPELINE
        ========================= */}

        <div className="incident-pipeline">
          {stages.map((stage, index) => (
            <div className="incident-stage-wrapper" key={stage.number}>
              <motion.div
                className="incident-stage"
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
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
              >
                <div className="stage-number">{stage.number}</div>

                <div className="stage-icon">
                  {index === 0 && "!"}
                  {index === 1 && "?"}
                  {index === 2 && "→"}
                  {index === 3 && "×"}
                  {index === 4 && "↻"}
                  {index === 5 && "✓"}
                  {index === 6 && "≡"}
                </div>

                <strong>{stage.title}</strong>

                <span>{stage.description}</span>

                <small>{stage.status}</small>
              </motion.div>

              {index < stages.length - 1 && (
                <div className="incident-connector">
                  <motion.div
                    animate={{
                      left: ["0%", "100%"],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.25,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* =========================
            AUTOMATION LOG
        ========================= */}

        <div className="incident-log">
          <div className="incident-log-header">
            <span>AUTOMATION LOG</span>

            <strong>LIVE</strong>
          </div>

          <div className="incident-log-body">
            <div>
              <span>14:21:17</span>

              <p>Wazuh detected unexpected process on ubuntu-pxe-001</p>

              <b className="log-alert">ALERT</b>
            </div>

            <div>
              <span>14:21:18</span>

              <p>Incident classified as HIGH severity</p>

              <b>ANALYZED</b>
            </div>

            <div>
              <span>14:21:21</span>

              <p>Automated remediation workflow initiated</p>

              <b>ACTION</b>
            </div>

            <div>
              <span>14:21:29</span>

              <p>Host verified and returned to known-good state</p>

              <b className="log-success">RECOVERED</b>
            </div>
          </div>
        </div>
      </motion.div>

      {/* =========================
          FINAL STATE
      ========================= */}

      <motion.div
        className="recovery-state"
        initial={{
          opacity: 0,
          scale: 0.97,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: false,
          amount: 0.2,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        <div className="recovery-ring">
          <div>✓</div>
        </div>

        <div className="recovery-content">
          <span>FINAL STATE</span>

          <strong>SYSTEM RECOVERED</strong>

          <p>
            Provision → Configure → Monitor → Detect → Respond → Recover →
            Verify → Audit
          </p>
        </div>

        <div className="recovery-status">
          <span />
          KNOWN-GOOD STATE
        </div>
      </motion.div>

      {/* =========================
          PBL COMPLETE
      ========================= */}

      <motion.div
        className="pbl-complete"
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
        <div className="complete-line" />

        <span>PBL-1 + PBL-2</span>

        <strong>BARE-METAL AUTOMATION</strong>

        <p>
          A complete infrastructure lifecycle from an empty physical machine to
          an automatically provisioned, configured, monitored, secured, and
          recoverable server.
        </p>
      </motion.div>
    </section>
  );
}

export default IncidentResponse;
