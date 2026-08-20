import { motion } from "motion/react";

function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-logo">
        <span className="logo-dot" />
        PXE<span>://</span>PBL
      </div>

      <div className="nav-links">
        <a href="#architecture">Architecture</a>

        <a href="#network">Network</a>

        <a href="#components">Components</a>
        <a href="#milestones">Milestone</a>
      </div>

      <a href="#milestone" className="Milestones">
        <span />
        PBL-1
      </a>
    </motion.nav>
  );
}

export default Navbar;
