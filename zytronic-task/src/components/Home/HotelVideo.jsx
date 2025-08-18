import { motion } from "framer-motion";

const HotelVideo = () => {
  return (
    <motion.div
      className="my-10 h-[50vh] "
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
    >
      <video
        controls
        src="/public/assets/hotel.mp4"
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
};

export default HotelVideo;
