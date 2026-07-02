import { CalendarDays, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import "./Events.css";

const events = [
  {
    date: "18 Aug",
    title: "Community Baraza",
    venue: "Kimbimbi Grounds"
  },
  {
    date: "22 Aug",
    title: "Youth Empowerment Forum",
    venue: "Tebere Hall"
  },
  {
    date: "28 Aug",
    title: "Women's Economic Forum",
    venue: "Mwea Stadium"
  }
];

function Events() {
  return (
    <section className="events" id="events">

      <div className="container">

        <div className="text-center">

          <span className="section-tag">

            Upcoming Events

          </span>

          <h2>

            Join the Campaign

          </h2>

        </div>

        <div className="events-list">

          {events.map((event, index) => (

            <motion.div

              key={index}

              className="event-card"

              initial={{ opacity: 0, x: -40 }}

              whileInView={{ opacity: 1, x: 0 }}

              viewport={{ once: true }}

              transition={{ delay: index * .2 }}

            >

              <div className="event-date">

                {event.date}

              </div>

              <div className="event-info">

                <h3>{event.title}</h3>

                <p>

                  <MapPin size={18} />

                  {event.venue}

                </p>

              </div>

              <button className="btn btn-primary">

                Attend

              </button>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Events;