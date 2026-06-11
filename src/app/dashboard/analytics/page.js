import UserManagementForm
from "../../../components/UserManagementForm";

export default function AnalyticsPage() {

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">

        <div className="bg-[#101b2d] p-8 rounded-3xl">

          <h1 className="text-2xl font-bold mb-4">
            80%
          </h1>

          <p className="text-gray-400 text-xl">
            User Growth
          </p>
        </div>

        <div className="bg-[#101b2d] p-8 rounded-3xl">

          <h1 className="text-2xl font-bold mb-4">
            12K
          </h1>

          <p className="text-gray-400 text-xl">
            Visitors
          </p>
        </div>

        <div className="bg-[#101b2d] p-8 rounded-3xl">

          <h1 className="text-2xl font-bold mb-4">
            1.2M
          </h1>

          <p className="text-gray-400 text-xl">
            Reach
          </p>
        </div>
      </div>

      {/* USER MANAGEMENT FORM */}

      <UserManagementForm />

    </div>
  );
}