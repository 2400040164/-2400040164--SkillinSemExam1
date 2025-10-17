import { Link } from 'react-router-dom';
import { LayoutDashboard } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-600 p-4 rounded-full">
            <LayoutDashboard className="w-12 h-12 text-white" />
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
          Welcome Home
        </h1>

        <p className="text-lg text-gray-600 text-center mb-8">
          Your gateway to a powerful dashboard experience with profile management and settings customization.
        </p>

        <div className="flex justify-center">
          <Link
            to="/dashboard"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Go to Dashboard
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Quick Links
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/dashboard/profile"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Profile
            </Link>
            <span className="text-gray-400">•</span>
            <Link
              to="/dashboard/settings"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
