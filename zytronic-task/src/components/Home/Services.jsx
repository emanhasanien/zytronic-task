import { motion } from "framer-motion";

const services = [
  { title: "Fitness Center", img: "/public/assets/fitness-bike.jpg" },
  { title: "Jacuzzi", img: "/public/assets/Jacuzzi.jpg" },
  { title: "Swimming Pool", img: "/public/assets/swimming-pool.jpg" },
  { title: "SPA Treatments", img: "/public/assets/SPA-Treatments.jpg" },
];

const Services = () => {
  return (
    <section className="py-12 px-6 md:px-20 grid grid-cols-1 md:grid-cols-2">
      <div className="w-[70%] mt-10">
        <h3 className="text-3xl font-bold  mb-8">
          Get The Best Hotel Fixyland Services
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, sunt
          beatae? Ipsa rem provident aspernatur cupiditate vel porro rerum
          repellendus.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
        {services.map((srv, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className="bg-white  dark:bg-gray-700 rounded shadow p-4 shadow-gray-500"
          >
            <img
              src={srv.img}
              alt={srv.title}
              className="w-full h-32 object-cover rounded  hover:scale-105 transition-all"
            />
            <h4 className="mt-4 font-semibold">{srv.title}</h4>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Inventore est totam, iste et illo deleniti.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
