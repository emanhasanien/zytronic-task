import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center h-[70vh] bg-cover bg-center "
      style={{ backgroundImage: `url('/public/assets/heroImg.jpg')`,opacity:"1" }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-white "
      >
        <h2 className="text-3xl md:text-6xl font-bold mb-4">
          Book With Best <br /> <h2 className="text-yellow-500">Luxury Hotel</h2>
        </h2>
        <div className="flex gap-4 justify-center mt-6">
          <button className="bg-primary px-6 py-2 rounded text-white">Explore More</button>
          <button className="bg-white text-primary px-6 py-2 rounded">Our Services</button>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero;
