import { useEffect, useState } from "react";

interface ConfirmOverlayProps {
  title?: string;
  message?: string;
  sendMessage?: boolean;
  onConfirm: (userMessage?: string) => void;
  onCancel?: () => void;
}

const ConfirmOverlay = ({
  title = "Are you sure?",
  message = "",
  sendMessage = false,
  onCancel,
  onConfirm,
}: ConfirmOverlayProps) => {
  const [userMessage, setUserMessage] = useState("");

  // disable scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-white/40 backdrop-blur-sm flex items-center justify-center z-100">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-3/4 text-center transform">
        <h2 className="text-l font-semibold text-gray-800 mb-3">{title}</h2>
        {message && <p className="text-gray-600 mb-6">{message}</p>}
        {sendMessage && (
          <textarea
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            placeholder="Enter an optional message to your guests"
            className="w-10/12 border rounded-md p-3 mb-6 resize-none text-sm"
            rows={4}
          />
        )}

        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-5 py-2 text-xs font-semibold text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(sendMessage ? userMessage : undefined)}
            className="px-5 py-2 text-xs font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900 transition"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmOverlay;
