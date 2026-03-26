"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";


const Banner = () => {
 const router = useRouter();
  const title = "Fast, Reliable Plumbing Services";
  const subtitle =
    "Fast, affordable, and professional plumbing solutions for your home and business.";

  return (
    <div
      className="w-full min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/Banner_Image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-4xl text-center text-white">

        {/* Title Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          {title}
        </motion.h1>

        {/* Subtitle Animation */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-4 text-lg md:text-xl text-gray-200"
        >
          {subtitle}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition">
            Contact Now
          </a>

          <Link href={'/Privacy_policy'}  className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition">
            Privacy Policy
          </Link>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 bg-white/10 backdrop-blur-md rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div>
            <p className="text-sm text-gray-300">
              Call Us For Any Plumbing Needs
            </p>
            <h3 className="text-xl font-semibold">
              SC (843) 241-8054 <br/>
              NC (910) 880-5473
            </h3>
          </div>

          <button className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg font-medium transition">
            Call Now
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default Banner;