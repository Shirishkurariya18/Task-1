import { motion } from "framer-motion";
import { FileText, CheckSquare, Gavel, CreditCard } from "lucide-react";
import FloatingCard from "./FloatingCard";
import PortalCard from "./PortalCard";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-between px-6 md:px-20 overflow-hidden bg-black  transition">

      {/* Background Blur Shapes */}
      <div className="absolute w-[500px] h-[500px] bg-blue-900 rounded-full blur-3xl opacity-40 top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-purple-800 rounded-full blur-3xl opacity-40 bottom-[-100px] right-[-100px]" />

      {/* LEFT TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl z-10"
      >
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white ">
          A single platform to manage every part of your legal work
        </h1>

        <p className="mt-6 text-lg text-white ">
          Track matters, coordinate schedules, manage clients,
          centralize documents, and handle communication — all in one system.
        </p>
      </motion.div>

      {/* RIGHT FLOATING CARDS */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="relative w-[500px] h-[500px] hidden md:block "
      >
        <FloatingCard
          label="Billing"
          Icon={CreditCard}
          color="bg-blue-600 border-2 border-transparent hover:border-green-400"
          rotation="rotate-[10deg]"
          position="top-[40px] right-[40px]"
        />

        <FloatingCard
          label="Matters"
          Icon={Gavel}
          color="bg-orange-500 border-2 border-transparent hover:border-cyan-400"
          rotation="rotate-[-12deg]"
          position="top-[150px] left-[20px]"
        />

        <FloatingCard
          label="Tasks"
          Icon={CheckSquare}
          color="bg-purple-700 border-2 border-transparent hover:border-red-300"
          rotation="rotate-[8deg]"
          position="bottom-[120px] left-[80px]"
        />

        <FloatingCard
          label="Documents"
          Icon={FileText}
          color="bg-indigo-800 border-2 border-transparent hover:border-yellow-400"
          rotation="rotate-[-8deg]"
          position="bottom-[60px] right-[20px]"
        />

        <PortalCard />
      </motion.div>
    </section>
  );
}