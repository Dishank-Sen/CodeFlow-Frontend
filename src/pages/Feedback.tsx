import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { toast } from "sonner";
import Navbar from "@/layout/navbar/Navbar";
import Footer from "@/layout/footer/Footer";

export default function Feedback() {
  const navigate = useNavigate();
  const { isLoggedIn, userName } = useUserStore();
  
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("general");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Redirect to login if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      toast.error("Please login to submit feedback");
      navigate("/login");
    }
  }, [isLoggedIn, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/feedback`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            userName,
            title: title.trim(),
            message: message.trim(),
            category,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit feedback");
      }

      toast.success("Feedback submitted successfully!");
      setSubmitted(true);
      setTitle("");
      setMessage("");
      setCategory("general");

      // Redirect after 2 seconds
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Feedback submission error:", error);
      toast.error("Failed to submit feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-950 text-white font-vt323 py-20 px-6">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center space-y-4">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              <h1 className="text-3xl font-bold">Thank You!</h1>
              <p className="text-gray-400">
                Your feedback has been received. We appreciate your input!
              </p>
              <p className="text-gray-500 text-sm">Redirecting to home...</p>
            </div>
          ) : (
            <>
              <h1 className="text-4xl font-bold mb-2">Send Us Your Feedback</h1>
              <p className="text-gray-400 mb-8">
                Help us improve CodeFlow CLI by sharing your thoughts and suggestions.
              </p>

              <form
                onSubmit={handleSubmit}
                className="bg-gray-900 border border-gray-700 rounded-lg p-8 space-y-6"
              >
                {/* Category Selection */}
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Category
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { value: "general", label: "General" },
                      { value: "bug", label: "Bug Report" },
                      { value: "feature", label: "Feature Request" },
                      { value: "documentation", label: "Documentation" },
                    ].map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setCategory(cat.value)}
                        className={`p-3 rounded-lg border transition-all ${
                          category === cat.value
                            ? "bg-blue-600 border-blue-500"
                            : "bg-gray-800 border-gray-700 hover:border-gray-600"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-semibold mb-2">
                    Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Brief title of your feedback"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors"
                    maxLength={100}
                  />
                  <p className="text-xs text-gray-500 mt-1">{title.length}/100</p>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your feedback in detail..."
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors resize-none h-40"
                    maxLength={2000}
                  />
                  <p className="text-xs text-gray-500 mt-1">{message.length}/2000</p>
                </div>

                {/* User Info Display */}
                <div className="bg-gray-800 rounded-lg p-4 text-sm">
                  <p className="text-gray-400">
                    Submitting as: <span className="text-white font-semibold">{userName}</span>
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting || !title.trim() || !message.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-vt323 py-3"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {isSubmitting ? "Submitting..." : "Submit Feedback"}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
