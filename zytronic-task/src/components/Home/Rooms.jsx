import { motion } from "framer-motion";

const roomsData = [
  { title: "Deluxe Rooms", img: "/public/assets/delux-room.jpg" },
  { title: "Junior Rooms", img: "/public/assets/junior-room.jpg" },
  { title: "Family Rooms", img: "/public/assets/family-room.jpg" },
  { title: "Single Rooms", img: "/public/assets/single-room.jpg" },
];

const Rooms = () => {
  return (
    <section className="py-12 px-6 md:px-20 bg-gray-100 dark:bg-gray-800">
      <h3 className="text-3xl font-bold text-center mb-8">
        The Best Luxury Rooms And Suites
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {roomsData.map((room, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-gray-700 rounded shadow p-4 "
          >
            <img
              src={room.img}
              alt={room.title}
              className="w-full h-36 object-cover rounded hover:scale-105 transition-all"
            />
            <h4 className="mt-4 font-bold ">{room.title}</h4>
            <p className="text-start">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat
              temporibus assumenda deleniti culpa quam? Optio?
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Rooms;
