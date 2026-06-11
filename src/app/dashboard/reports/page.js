export default function ReportsPage() {
  return (
    <div className="text-white">

      <h1 className="text-5xl font-bold mb-8">
        Reports Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        <div className="bg-[#101b2d] p-8 rounded-3xl h-[250px]">
          <h2 className="text-3xl font-bold mb-4">
            Monthly Reports
          </h2>

          <p className="text-gray-400 text-lg leading-8">
            All monthly report data appears here.
          </p>
        </div>

        <div className="bg-[#101b2d] p-8 rounded-3xl h-[250px]">
          <h2 className="text-3xl font-bold mb-4">
            Yearly Reports
          </h2>

          <p className="text-gray-400 text-lg leading-8">
            All yearly report data appears here.
          </p>
        </div>
      </div>

      <div className="bg-[#101b2d] rounded-3xl p-8 h-[450px] flex items-center justify-center text-4xl text-gray-500">
        Reports Chart Area
      </div>
    </div>
  );
}
