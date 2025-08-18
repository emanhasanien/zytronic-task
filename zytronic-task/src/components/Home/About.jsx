import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="py-12 px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <img
          className=" bg-cover bg-center w-full h-full rounded-md hover:scale-105 transition-all"
          style={{
            backgroundImage: `url('/public/assets/about.jpg')`,
            opacity: "1",
          }}
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
       <div>
         <p className="text-primary uppercase font-semibold mb-2">
          About Company
        </p>
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          World Class Luxury Hotel and Resort Near City
        </h3>

        <ul className="space-y-2 mt-4">
          <li>✔ Comfortable Room</li>
          <li>✔ 24/7 Room Service</li>
          <li>✔ Free Wifi Facility</li>
          <li>✔ Spa & Wellness</li>
          <li>✔ Swimming Pool</li>
          <li>✔ Restaurant & Bar</li>
        </ul>

        <p className="mt-6 italic">Robert J. Anderson (Founder, Fixyland)</p>
       </div>
      </motion.div>
    </section>
  );
};

export default About;
