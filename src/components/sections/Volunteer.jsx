import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "./Volunteer.css";

function Volunteer() {

    return (

        <section
            id="volunteer"
            className="volunteer">

            <div className="container volunteer-container">

                <motion.div

                    initial={{opacity:0,y:50}}
                    whileInView={{opacity:1,y:0}}
                    viewport={{once:true}}

                >

                    <span className="section-tag">

                        Join The Movement

                    </span>

                    <h2>

                        Together We Can Build
                        <br/>
                        A Better Tebere Ward

                    </h2>

                    <p>

                        Whether you're a student,
                        farmer,
                        entrepreneur,
                        teacher,
                        or professional,
                        your contribution matters.

                    </p>

                </motion.div>

                <motion.form

                    initial={{opacity:0,y:50}}
                    whileInView={{opacity:1,y:0}}
                    viewport={{once:true}}
                    transition={{delay:.2}}

                    className="volunteer-form">

                    <input
                        placeholder="Full Name"
                    />

                    <input
                        placeholder="Phone Number"
                    />

                    <input
                        placeholder="Email Address"
                    />

                    <input
                        placeholder="Village"
                    />

                    <textarea
                        rows="5"
                        placeholder="How would you like to help?"
                    />

                    <button className="btn btn-primary">

                        Become a Volunteer

                        <ArrowRight
                            size={18}
                            style={{marginLeft:8}}
                        />

                    </button>

                </motion.form>

            </div>

        </section>

    )

}

export default Volunteer;