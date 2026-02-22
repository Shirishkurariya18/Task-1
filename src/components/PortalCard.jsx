import { motion } from "framer-motion";

export default function PortalCard() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity }}
      className="absolute top-[200px] left-[180px] flex items-center gap-3 px-5 py-3 rounded-full bg-white/80 backdrop-blur-lg shadow-lg rotate-[6deg] hover:scale-105 transition border-3 border-transparent hover:border-green-400"
    >
      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-semibold text-sm">
        👦🏾
      </div>

      <span className="text-gray-700 dark:text-white font-medium">
        John Doe - Portal
      </span>
    </motion.div>
  );
}