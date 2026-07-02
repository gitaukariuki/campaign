import { motion } from "framer-motion";
import {
  Tractor,
  GraduationCap,
  HeartPulse,
  Droplets,
  Road,
  Users,
} from "lucide-react";

import "./Manifesto.css";

const manifesto = [
  {
    icon: <Tractor size={42} />,
    title: "Agriculture",
    text: "Modern farming, irrigation support, better markets and value addition."
  },
  {
    icon: <Road size={42} />,
    title: "Roads & Infrastructure",
    text: "Accessible roads, street lighting and improved transport."
  },
  {
    icon: <Droplets size={42} />,
    title: "Water",
    text: "Reliable clean water for every household and institution."
  },
  {
    icon: <GraduationCap size={42} />,
    title: "Education",
    text: "Scholarships, libraries, ICT centres and ECD support."
  },
  {
    icon: <HeartPulse size={42} />,
    title: "Healthcare",
    text: "Modern dispensaries and improved community health services."
  },
  {
    icon: <Users size={42} />,
    title: "Youth & Women",
    text: "Employment, entrepreneurship and empowerment initiatives."
  }
];

function Manifesto() {

  return (

    <section
      id="manifesto"
      className="manifesto">

      <div className="container">

        <div className="text-center">

          <span className="section-tag">

            Our Manifesto

          </span>

          <h2>

            Development Priorities

          </h2>

          <p>

            A practical roadmap for building a stronger,
            more prosperous and united Tebere Ward.

          </p>

        </div>

        <div className="manifesto-grid">

          {manifesto.map((item, index) => (

            <motion.div

              key={index}

              initial={{ opacity: 0, y: 40 }}

              whileInView={{ opacity: 1, y: 0 }}

              viewport={{ once: true }}

              transition={{ delay: index * .1 }}

              className="manifesto-card"

            >

              <div className="manifesto-icon">

                {item.icon}

              </div>

              <h3>

                {item.title}

              </h3>

              <p>

                {item.text}

              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default Manifesto;