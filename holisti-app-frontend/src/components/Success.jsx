import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Success({ currentUser }) {
  const [params] = useSearchParams();
  const panel = params.get("panel");
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to dashboard if currentUser exists
    if (currentUser) {
      const timer = setTimeout(() => {
        navigate("/dashboard");
      }, 3000); // wait 3s before redirecting
      return () => clearTimeout(timer);
    }
  }, [currentUser, navigate]);

  return (
    <div className="p-10 max-w-xl mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4">
        Payment Successful 🎉
      </h1>

      {currentUser ? (
        <p className="mb-6">
          You purchased the <strong>{panel}</strong> panel.
        </p>
      ) : (
        <p className="mb-6 text-red-600">
          Please log in to see your purchase.
        </p>
      )}

      {!currentUser && (
        <button
          onClick={() => navigate("/register")}
          className="bg-green-600 text-white px-6 py-3 rounded"
        >
          Create Your Account
        </button>
      )}
    </div>
  );
}