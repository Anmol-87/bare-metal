import { motion } from "motion/react";

function NetworkTopology() {
  return (
    <section className="network-section" id="network">
      <div className="network-header">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          02 / LAB NETWORK
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          An isolated network
          <br />
          <span>for bare-metal provisioning.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ onee: false }}
        >
          PXE development should run inside a controlled lab network. The
          provisioning server provides DHCP and network-boot services to
          physical clients through a dedicated switch.
        </motion.p>
      </div>

      <motion.div
        className="network-diagram"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ onee: false }}
        transition={{ duration: 0.7 }}
      >
        <div className="network-label top-label">
          LAB NETWORK · 192.168.50.0/24
        </div>

        <div className="network-node pxe-node">
          <div className="node-index">01</div>

          <div className="node-icon">PXE</div>

          <div className="node-info">
            <span>PROVISIONING SERVER</span>
            <strong>PXE SERVER</strong>
            <small>192.168.50.10/24</small>
          </div>

          <div className="node-services">
            <span>DHCP</span>
            <span>TFTP</span>
            <span>HTTP</span>
          </div>
        </div>

        <div className="network-connection vertical-connection connection-a">
          <span className="packet packet-a" />
          <span className="connection-text">ETHERNET</span>
        </div>

        <div className="network-switch">
          <div className="switch-top">
            <span>02</span>
            <span>NETWORK SWITCH</span>
          </div>

          <div className="switch-body">
            <div className="switch-port active" />
            <div className="switch-port active" />
            <div className="switch-port" />
            <div className="switch-port" />
            <div className="switch-port" />
            <div className="switch-port" />
            <div className="switch-port" />
            <div className="switch-port" />
          </div>

          <div className="switch-status">
            <span />
            ISOLATED LAB SEGMENT
          </div>
        </div>

        <div className="network-branches">
          <div className="branch branch-left">
            <div className="branch-line" />

            <div className="network-node client-node">
              <div className="node-index">03</div>

              <div className="node-icon client-icon">PC</div>

              <div className="node-info">
                <span>BARE-METAL CLIENT</span>
                <strong>PHYSICAL MACHINE</strong>
                <small>DHCP ASSIGNED</small>
              </div>

              <div className="boot-status">
                <span />
                PXE READY
              </div>
            </div>
          </div>

          <div className="branch branch-right">
            <div className="branch-line" />

            <div className="network-node client-node">
              <div className="node-index">04</div>

              <div className="node-icon client-icon">PC</div>

              <div className="node-info">
                <span>BARE-METAL CLIENT</span>
                <strong>PHYSICAL MACHINE</strong>
                <small>DHCP ASSIGNED</small>
              </div>

              <div className="boot-status">
                <span />
                PXE READY
              </div>
            </div>
          </div>
        </div>

        <div className="dhcp-pool">
          <span>DHCP POOL</span>
          <strong>192.168.50.100 — 192.168.50.200</strong>
          <small>12h lease</small>
        </div>
      </motion.div>

      <motion.div
        className="network-warning"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ onee: false }}
      >
        <div className="warning-icon">!</div>

        <div>
          <span>NETWORK SAFETY</span>

          <p>
            Do not introduce a second uncontrolled DHCP server onto a
            production, home, or college network. Use an isolated switch, VLAN,
            or dedicated lab segment while developing PXE.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default NetworkTopology;
