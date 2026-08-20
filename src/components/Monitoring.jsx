import { motion } from "motion/react";

function Monitoring() {
  const metrics = [
    {
      number: "01",
      label: "CPU UTILIZATION",
      value: "23.4",
      unit: "%",
    },
    {
      number: "02",
      label: "MEMORY USAGE",
      value: "41.8",
      unit: "%",
    },
    {
      number: "03",
      label: "NETWORK",
      value: "1.24",
      unit: "Gb/s",
    },
    {
      number: "04",
      label: "DISK USAGE",
      value: "38.6",
      unit: "%",
    },
  ];

  return (
    <section className="monitoring-section" id="monitoring">
      {/* =========================
          HEADER
      ========================= */}

      <div className="monitoring-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          06 / INFRASTRUCTURE MONITORING
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          The server is alive.
          <br />
          <span>Now we watch it.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          After provisioning and configuration, SNMP provides infrastructure
          visibility. CPU, memory, disk, and network information can be
          collected and exposed to the central monitoring system.
        </motion.p>
      </div>

      {/* =========================
          MONITORING DASHBOARD
      ========================= */}

      <motion.div
        className="monitoring-dashboard"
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
        {/* Dashboard Header */}

        <div className="monitoring-dashboard-header">
          <div className="monitoring-title">
            <span className="monitoring-dot" />

            <div>
              <span>MONITORING TARGET</span>

              <strong>UBUNTU-PXE-001</strong>
            </div>
          </div>

          <div className="monitoring-online">
            <span />
            ONLINE
          </div>
        </div>

        {/* =========================
            SERVER INFORMATION
        ========================= */}

        <div className="monitoring-server">
          <div className="server-visual">
            <div className="server-rack">
              <div className="rack-line">
                <span />
                <span />
                <span />
              </div>

              <div className="rack-line">
                <span />
                <span />
                <span />
              </div>

              <div className="rack-line">
                <span />
                <span />
                <span />
              </div>

              <div className="rack-line">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="server-pulse" />
          </div>

          <div className="server-details">
            <span>MANAGED SERVER</span>

            <strong>192.168.50.10</strong>

            <small>Ubuntu Server · SNMP Enabled</small>

            <div className="server-details-row">
              <span>UPTIME</span>

              <strong>14d 07h 32m</strong>
            </div>

            <div className="server-details-row">
              <span>SNMP</span>

              <strong className="green-text">ACTIVE</strong>
            </div>
          </div>
        </div>

        {/* =========================
            METRICS
        ========================= */}

        <div className="monitoring-metrics">
          {metrics.map((metric, index) => (
            <motion.div
              className="monitoring-metric"
              key={metric.number}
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
              <div className="metric-top">
                <span>{metric.number}</span>

                <span>SNMP</span>
              </div>

              <div className="metric-label">{metric.label}</div>

              <div className="metric-value">
                <strong>{metric.value}</strong>

                <span>{metric.unit}</span>
              </div>

              <div className="metric-bar">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{
                    width:
                      metric.label === "CPU UTILIZATION"
                        ? "23%"
                        : metric.label === "MEMORY USAGE"
                          ? "42%"
                          : metric.label === "DISK USAGE"
                            ? "39%"
                            : "68%",
                  }}
                  viewport={{
                    once: false,
                  }}
                  transition={{
                    duration: 1,
                    delay: index * 0.1,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================
            NETWORK GRAPH
        ========================= */}

        <div className="monitoring-graph">
          <div className="graph-header">
            <div>
              <span>NETWORK TRAFFIC</span>

              <strong>ETH0</strong>
            </div>

            <div className="graph-live">
              <span />
              LIVE
            </div>
          </div>

          <div className="graph-area">
            <div className="graph-grid" />

            <svg
              className="traffic-line"
              viewBox="0 0 900 180"
              preserveAspectRatio="none"
            >
              <motion.path
                d="
                  M0 135
                  C40 130 55 95 90 105
                  C120 115 130 145 165 125
                  C205 100 220 75 260 95
                  C300 115 315 145 350 120
                  C390 90 405 55 445 85
                  C480 110 495 130 530 105
                  C570 75 585 45 625 70
                  C665 95 680 120 720 90
                  C760 60 785 75 810 55
                  C840 35 865 55 900 30
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                initial={{
                  pathLength: 0,
                }}
                whileInView={{
                  pathLength: 1,
                }}
                viewport={{
                  once: false,
                }}
                transition={{
                  duration: 1.8,
                  ease: "easeInOut",
                }}
              />
            </svg>

            <div className="graph-axis">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>NOW</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* =========================
          MONITORING FLOW
      ========================= */}

      <motion.div
        className="monitoring-flow"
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
        <div className="flow-step">
          <span>01</span>

          <strong>SERVER</strong>

          <small>Ubuntu host</small>
        </div>

        <div className="flow-line">
          <motion.div
            animate={{
              left: ["0%", "100%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        <div className="flow-step">
          <span>02</span>

          <strong>SNMP</strong>

          <small>Metrics</small>
        </div>

        <div className="flow-line">
          <motion.div
            animate={{
              left: ["0%", "100%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              delay: 0.8,
            }}
          />
        </div>

        <div className="flow-step">
          <span>03</span>

          <strong>CENTRAL</strong>

          <small>Monitoring</small>
        </div>
      </motion.div>

      {/* =========================
          STATUS
      ========================= */}

      <motion.div
        className="monitoring-status"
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
        <div className="status-icon">✓</div>

        <div>
          <span>MONITORING ACTIVE</span>

          <p>
            The provisioned server is now visible to the infrastructure
            monitoring layer.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default Monitoring;
