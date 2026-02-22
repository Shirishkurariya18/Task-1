import { motion } from "framer-motion";

export default function FloatingCard({
  label,
  Icon,
  color,
  rotation,
  position,
}) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className={`absolute flex items-center gap-2 px-6 py-3 rounded-full shadow-xl text-white ${color} ${rotation} ${position} backdrop-blur-md hover:scale-105 transition`}
    >
      <Icon size={18} />
      <span className="font-medium">{label}</span>
    </motion.div>
  );
}