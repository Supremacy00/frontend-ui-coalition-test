import { User } from "lucide-react";

const EmptyState = () => {
  return (
    <div className="flex items-center justify-center h-full bg-white rounded-2xl">
      <div className="text-center p-8 max-w-md">
        <div className="mx-auto bg-custom8 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
          <User className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-lg font-bold text-gray-800 mb-2">
          Please Select a Patient
        </h2>
        <p className="text-secondary text-sm font-light mb-6">
          Choose a patient from the sidebar to view their details and medical
          records.
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
