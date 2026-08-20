import { motion } from "motion/react";

function Hero() {
  return (
    <section className="hero" id="project">
      <div className="hero-content">
        <motion.div
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="status-dot" />
          BARE-METAL PROVISIONING · PBL-1
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Provision.
          <br />
          Configure.
          <br />
          <span>Monitor.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          A practical bare-metal provisioning pipeline using PXE, Ubuntu
          Autoinstall, and Ansible to turn physical machines into
          ready-to-manage Linux servers.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a href="#architecture" className="primary-button">
            Explore Architecture
            <span>→</span>
          </a>

          <a href="#milestones" className="secondary-button">
            View Roadmap
          </a>
        </motion.div>
      </div>

      <div className="hero-visual">
        <div className="visual-grid" />

        <motion.div
          className="server-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="server-header">
            <div>
              <span className="server-status" />
              PXE SERVER
            </div>

            <span className="server-ip">192.168.50.10</span>
          </div>

          <div className="server-body">
            <div className="server-icon">PXE</div>

            <div>
              <strong>Provisioning Node</strong>
              <p>DHCP · TFTP · HTTP</p>
            </div>
          </div>

          <div className="server-footer">
            <span>NETWORK</span>
            <span>192.168.50.0/24</span>
          </div>
        </motion.div>

        <motion.div
          className="connection-line line-one"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        />

        <motion.div
          className="pipeline-node node-dhcp"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
        >
          <span>01</span>
          DHCP
        </motion.div>

        <motion.div
          className="connection-line line-two"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
        />

        <motion.div
          className="pipeline-node node-pxe"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
        >
          <span>02</span>
          PXE / iPXE
        </motion.div>

        <motion.div
          className="connection-line line-three"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
        />

        <motion.div
          className="pipeline-node node-ubuntu"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
        >
          <span>03</span>
          UBUNTU
        </motion.div>

        <motion.div
          className="connection-line line-four"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 1.7 }}
        />

        <motion.div
          className="pipeline-node node-ansible"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8 }}
        >
          <span>04</span>
          ANSIBLE
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
