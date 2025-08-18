import { motion } from "framer-motion";
import hotelImg1 from '/public/assets/hotel1.jpg'
import hotelImg2 from '/public/assets/hotel2.jpg'

const HotelDiscount = () => {
  return (
   <section className="w-[80%] mx-auto my-20">
     <motion.div
     
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
    >
      <h2 className="text-center text-3xl font-bold  mb-8 my-10">
        Special Discount for Hotel & Resort Booking
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div  className="relative">
          <div className="absolute w-full h-full bg-black opacity-50 top-0 left-0 flex items-center justify-center">
            <h4 className="text-white text-3xl font-bold  ">Get 30% Off on Hotel Booking</h4>
          </div>
          <img src={hotelImg1} alt="" className="w-full rounded-md "/>
        </div>
        <div  className="relative">
           <div className="absolute w-full h-full bg-black opacity-50 top-0 left-0 flex items-center justify-center">
            <h4 className="text-white text-3xl font-bold  ">Get 35% Off on Resort Booking</h4>
          </div>
          <img src={hotelImg2} alt=""  className="w-full rounded-md"/>
        </div>
      </div>
    </motion.div>
   </section>
  );
};

export default HotelDiscount;
