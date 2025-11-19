
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface OTPModalProps {
  open: boolean;
  onClose: () => void;
  onVerify: (otp: string) => void;
  email: string;
}

const OTPModal: React.FC<OTPModalProps> = ({ open, onClose, onVerify, email }) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next
    const next = document.getElementById(`otp-${index + 1}`);
    if (value && next) next.focus();
  };

  const handleSubmit = () => {
    const code = otp.join("");
    if (code.length === 6) onVerify(code);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md relative"
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ duration: 0.3 }}
          >
            {/* Title */}
            <h2 className="text-2xl font-bold text-gray-900 text-center">
              Verify Your Email
            </h2>
            <p className="text-gray-600 text-center mt-2">
              Enter the 6-digit code sent to  
              <span className="font-semibold text-red-600"> {email}</span>
            </p>

            {/* OTP Inputs */}
            <div className="flex justify-center gap-3 mt-6">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, i)}
                  className="w-12 h-12 text-center text-xl font-semibold border-2 rounded-xl 
                  border-gray-300 focus:border-red-600 focus:ring-red-500 outline-none"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              onClick={handleSubmit}
              className="w-full mt-6 bg-red-600 text-white py-3 rounded-xl hover:bg-red-700 transition"
            >
              Verify Code
            </button>

            {/* Resend */}
            <p className="text-sm text-gray-600 text-center mt-4">
              Didn’t receive the code?{" "}
              <button className="text-red-600 font-medium hover:underline">
                Resend
              </button>
            </p>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 text-xl"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OTPModal;
