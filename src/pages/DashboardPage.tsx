"use client";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useGame } from "../context/GameContext";
import ThemeToggle from "../components/ThemeToggle";
import { useTranslation } from "react-i18next";
import LanguageToggle from "../components/LanguageToggle";

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { getRewardStats } = useGame();
  const navigate = useNavigate();
  const stats = getRewardStats();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-gray-800 dark:to-gray-700 text-white p-6 shadow-lg transition-colors duration-500">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">{t("welcome")}</h1>
            <p className="text-blue-100 dark:text-gray-300">
              Welcome, {user?.phone}
            </p>
          </div>
          <div className="flex justify-between gap-x-10">
            <ThemeToggle />
            <LanguageToggle />
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white text-black dark:bg-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 transition-colors duration-500">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {t("yourWallet")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6">
              <p className="text-sm opacity-90"> {t("totalPoints")}</p>
              <p className="text-4xl font-bold">{user?.walletPoints || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6">
              <p className="text-sm opacity-90">{t("pointsEarned")}</p>
              <p className="text-4xl font-bold">{stats.earned}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-6">
              <p className="text-sm opacity-90">{t("pointsSpent")}</p>
              <p className="text-4xl font-bold">{stats.spent}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 transition-colors duration-500">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
            {t("availableGames")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className="bg-gradient-to-br from-yellow-400 to-yellow-500 dark:from-yellow-500 dark:to-yellow-600 rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition transform hover:scale-105 cursor-pointer"
              onClick={() => navigate("/game?type=scratchcard")}
            >
              <div className="text-5xl mb-4">🎫</div>
              <h3 className="text-2xl font-bold mb-2">{t("scratchcard")}</h3>
              <p className="text-yellow-100 dark:text-yellow-200 mb-4">
                {t("scratchDesc")}
              </p>
              <button className="bg-white text-yellow-600 font-bold px-6 py-2 rounded-lg hover:bg-yellow-50 transition">
                {t("playNow")}
              </button>
            </div>

            <div
              className="bg-gradient-to-br from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition transform hover:scale-105 cursor-pointer"
              onClick={() => navigate("/game?type=spinwheel")}
            >
              <div className="text-5xl mb-4">🎡</div>
              <h3 className="text-2xl font-bold mb-2">{t("spinWheel")}</h3>
              <p className="text-purple-100 dark:text-purple-200 mb-4">
                {t("spinDesc")}
              </p>
              <button className="bg-white text-purple-600 font-bold px-6 py-2 rounded-lg hover:bg-purple-50 transition">
                {t("playNow")}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4 justify-center">
          <button
            onClick={() => navigate("/rewards")}
            className="px-6 py-2 bg-gray-500 text-white dark:bg-black dark:text-white hover:bg-gray-600 dark:hover:bg-gray-800 rounded-lg font-semibold transition"
          >
            {t("viewHistory")}
          </button>
        </div>
      </main>
    </div>
  );
}
