import React, { useEffect, useState, useRef } from "react";

import * as motion from "motion/react-client";

export default function GrandTotal({ grandTotal }) {
  const constraintsRef = useRef(null);

  return (
    <motion.div
      className="w-full px-4 mb-6 rounded-2xl overflow-hidden relative shadow-lg bg-[#9ee493]"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        ref={constraintsRef}
        className="w-full relative border border-gray-300 overflow-hidden"
      >
        <motion.div
          drag
          dragConstraints={constraintsRef}
          dragElastic={0.2}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
          className="bg-[#daf7dc] rounded-lg shadow-md w-1/2 md:w-1/3"
        >
          {/* Content */}
          <div className="z-30 p-6 flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700">
              Grand Total
            </span>
            <motion.span
              className="text-2xl font-bold text-gray-500"
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 1.0,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            >
              {grandTotal}
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
