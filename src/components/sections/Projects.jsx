import { motion } from "framer-motion";
import "./Projects.css";

const projects = [
  {
    image: "/images/farmer1.jpg",
    title: "Agricultural Empowerment",
    text: "Supporting farmers through irrigation, markets and modern farming."
  },
  {
    image: "/images/youth.jpg",
    title: "Youth Empowerment",
    text: "Creating employment, sports and innovation opportunities."
  },
  {
    image: "/images/road.jpg",
    title: "Road Infrastructure",
    text: "Opening roads and improving accessibility throughout Tebere Ward."
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">

        <div className="text-center">

          <span className="section-tag">
            Featured Projects
          </span>

          <h2>
            Building a Better Tebere
          </h2>

          <p>
            Development starts with action. Here are some of the priorities
            guiding this campaign.
          </p>

        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * .2 }}
            >

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.text}</p>

                <button className="btn btn-primary">

                  Learn More

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;