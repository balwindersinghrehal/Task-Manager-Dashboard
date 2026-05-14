export default function App() {
  const tasks = [
    {
      id: 1,
      title: "Build React UI",
      status: "Completed",
      priority: "High",
    },
    {
      id: 2,
      title: "Connect API",
      status: "In Progress",
      priority: "Medium",
    },
    {
      id: 3,
      title: "Deploy Project",
      status: "Pending",
      priority: "Low",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-red-100 text-red-700";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-500";
      case "Medium":
        return "bg-yellow-500";
      default:
        return "bg-green-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Task Manager Dashboard
          </h1>
          <p className="text-gray-500 mb-8">
            Small React Project with Full Code
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-2xl shadow-sm">
              <h2 className="text-lg font-semibold text-blue-700">
                Total Tasks
              </h2>
              <p className="text-3xl font-bold mt-2">{tasks.length}</p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl shadow-sm">
              <h2 className="text-lg font-semibold text-green-700">
                Completed
              </h2>
              <p className="text-3xl font-bold mt-2">
                {tasks.filter((task) => task.status === "Completed").length}
              </p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl shadow-sm">
              <h2 className="text-lg font-semibold text-yellow-700">
                Pending
              </h2>
              <p className="text-3xl font-bold mt-2">
                {
                  tasks.filter((task) => task.status !== "Completed")
                    .length
                }
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-4 rounded-l-xl">Task</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 rounded-r-xl">Priority</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr
                    key={task.id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="p-4 font-medium text-gray-700">
                      {task.title}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                          task.status
                        )}`}
                      >
                        {task.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${getPriorityColor(
                            task.priority
                          )}`}
                        ></div>
                        <span className="font-medium text-gray-700">
                          {task.priority}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg transition">
              Add New Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
