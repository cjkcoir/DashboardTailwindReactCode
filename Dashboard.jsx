import { useEffect, useState } from "react";

function DashBoard() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
      <header className="flex justify-between p-4 bg-white shadow-md dark:bg-gray-800">
        <div className="text-xl font-bold text-gray-800 dark:text-gray-200">
          My DashBoard
        </div>
        <nav className="hidden md:flex space-x-4">
          <a href="" className="hover:text-indigo-500 hover:font-bold">
            Home
          </a>
          <a href="" className="hover:text-indigo-500 hover:font-bold">
            Dashborad
          </a>
          <a href="" className="hover:text-indigo-500 hover:font-bold">
            Settings
          </a>
          <a href="" className="hover:text-indigo-500 hover:font-bold">
            Profile
          </a>
        </nav>
      </header>
      <div className="flex">
        <aside className="hidden md:flex  flex-col h-screen p-4 space-y-4 w-64 bg-gray-200 dark:bg-gray-800">
          <a href="">Dashboard</a>
          <a href="">Analytics</a>
          <a href="">Projects</a>
          <a href="">Settings</a>
        </aside>
        <main className="p-4 w-full">
          <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-6 w-fit mx-auto">
            <div className="p-4 bg-white dark:bg-gray-800 shadow-lg  rounded-2xl hover:shadow-2xl transition bg-gradient-to-br from-indigo-500 to-indigo-300">
              <div className="text-sm font-semibold text-white dark:text-gray-900">
                Users
              </div>
              <div className="mt-4 text-2xl font-bold text-white dark:text-gray-900">
                1,245
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 shadow-lg  rounded-2xl hover:shadow-2xl transition bg-gradient-to-br from-green-500 to-green-400">
              <div className="text-sm font-semibold text-white dark:text-gray-900">
                Revenue
              </div>
              <div className="mt-4 text-2xl font-bold text-white dark:text-gray-900">
                $12,345
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 shadow-lg  rounded-2xl hover:shadow-2xl transition bg-gradient-to-br from-blue-500 to-blue-400">
              <div className="text-sm font-semibold text-white dark:text-gray-900">
                Orders
              </div>
              <div className="mt-4 text-2xl font-bold text-white dark:text-gray-900">
                354
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 shadow-lg  rounded-2xl hover:shadow-2xl transition bg-gradient-to-br from-yellow-500 to-yellow-400">
              <div className="text-sm font-semibold text-white dark:text-gray-900">
                Feedback
              </div>
              <div className="mt-4 text-2xl font-bold text-white dark:text-gray-900">
                54
              </div>
            </div>
          </div>
          <div className="mt-6">
            <table className="min-w-full rounded-2xl bg-white dark:bg-gray-500 p-2 shadow-2xl">
              <thead>
                <tr className="text-left border-b-2 border-gray-500 dark:border-gray-500">
                  <th className="p-3 text-gray-700 dark:text-gray-400">
                    OrderId
                  </th>
                  <th className="p-3 text-gray-700 dark:text-gray-400">
                    Customer
                  </th>
                  <th className="p-3 text-gray-700 dark:text-gray-400">
                    Status
                  </th>
                  <th className="p-3 text-gray-700 dark:text-gray-400">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="odd:bg-gray-50 even:bg-white   border-b border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 text-left dark:text-gray-900">
                  <td className="p-3">#0001</td>
                  <td className="p-3">Johnson</td>
                  <td className="p-3">
                    <span className="text-sm px-2 py-1 font-semibold bg-green-200 text-green-500 rounded-full">
                      completed
                    </span>
                  </td>
                  <td className="p-3">$123.34</td>
                </tr>
                <tr className="odd:bg-gray-50 even:bg-white   border-b border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 text-left dark:text-gray-900">
                  <td className="p-3">#0002</td>
                  <td className="p-3">Vivian Richard</td>
                  <td className="p-3">
                    <span className="text-sm px-2 py-1 font-semibold bg-green-200 text-green-500 rounded-full">
                      completed
                    </span>{" "}
                  </td>
                  <td className="p-3">$23.34</td>
                </tr>
                <tr className="odd:bg-gray-50 even:bg-white   border-b border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 text-left dark:text-gray-900">
                  <td className="p-3">#0003</td>
                  <td className="p-3">Tendulkar</td>
                  <td className="p-3">
                    <span className="text-sm px-2 py-1 font-semibold bg-orange-200 text-orange-500 rounded-full">
                      Transit
                    </span>
                  </td>
                  <td className="p-3">$12334.34</td>
                </tr>
                <tr className="odd:bg-gray-50 even:bg-white   border-b border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 text-left dark:text-gray-900">
                  <td className="p-3">#0004</td>
                  <td className="p-3">Sachin</td>
                  <td className="p-3">
                    <span className="text-sm px-2 py-1 font-semibold bg-red-200 text-red-500 rounded-full">
                      Pending
                    </span>
                  </td>
                  <td className="p-3">$123.34</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <footer className="flex flex-col md:flex-row items-center justify-between p-4 bg-white dark:bg-gray-800 shadow-inner ">
        <div className="text-gray-600 text-sm dark:text-gray-300">
          @2025. DashBorad All rights Reserved..
        </div>
        <div className="flex space-x-4 mt-3">
          <a href="" className="text-indigo-500">
            Privacy
          </a>
          <a href="" className="text-indigo-500">
            Terms
          </a>
          <a href="" className="text-indigo-500">
            Contact
          </a>
        </div>
      </footer>
      <button
        onClick={() => setDark(!dark)}
        className="m-2 px-2 py-2 bg-blue-600 text-white rounded"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default DashBoard;
