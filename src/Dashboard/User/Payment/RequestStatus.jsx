import { CheckCircle, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";

const RequestStatus = ({ type = "success" }) => {
  const navigate = useNavigate();

  const status = {
    success: {
      icon: <CheckCircle className="text-green-500 w-10 h-10" />,
      title: "Payment Successful!",
      message: "Your contact request has been submitted. You'll be able to view the contact once approved.",
    },
    already: {
      icon: <AlertTriangle className="text-yellow-500 w-10 h-10" />,
      title: "Already Requested!",
      message: "You’ve already submitted a contact request for this biodata.",
    },
  }[type];

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 bg-white rounded-xl shadow-md max-w-md mx-auto">
      {status.icon}
      <h2 className="text-2xl font-semibold mt-4">{status.title}</h2>
      <p className="text-center text-gray-600 mt-2">{status.message}</p>
      <button onClick={() => navigate("/dashboard/my-contact-request")} className="mt-6">
        Go to My Requests
      </button>
    </div>
  );
};

export default RequestStatus;
