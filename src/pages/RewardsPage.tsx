"use client";

import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";
import ThemeToggle from "../components/ThemeToggle";
import { useTranslation } from "react-i18next";
import LanguageToggle from "../components/LanguageToggle";

export default function RewardsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { rewards } = useGame();

  const earnedRewards = rewards.filter((r) => r.status === "earned");
  const spentRewards = rewards.filter((r) => r.status === "spent");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-gray-800 dark:to-gray-700 text-white p-6 shadow-lg transition-colors duration-500">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">{t("rewardsHistory")}</h1>
          <div className="flex justify-between gap-x-10">
            <button
              onClick={() => navigate("/dashboard")}
              className="px-4 py-2 bg-white text-blue-600 dark:bg-gray-900 dark:text-white font-semibold rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition"
            >
              {t("backToDashboard")}
            </button>
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition-colors duration-500">
            <h2 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">
              ✓ {t("earnedRewards")}
            </h2>

            {earnedRewards.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">
                {t("noEarnedRewards")}
              </p>
            ) : (
              <div className="space-y-3">
                {earnedRewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="bg-green-50 dark:bg-green-950 border-l-4 border-green-600 dark:border-green-500 p-4 rounded"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-100">
                          {reward.description}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(reward.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-green-600 dark:text-green-400">
                        +{reward.amount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition-colors duration-500">
            <h2 className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-4">
              ✗ {t("spentRewards")}
            </h2>

            {spentRewards.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">
                {t("noSpentRewards")}
              </p>
            ) : (
              <div className="space-y-3">
                {spentRewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="bg-orange-50 dark:bg-orange-950 border-l-4 border-orange-600 dark:border-orange-400 p-4 rounded"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-100">
                          {reward.description}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(reward.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
                        -{reward.amount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition-colors duration-500">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {t("summary")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("totalEarned")}
              </p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                {earnedRewards.reduce((sum, r) => sum + r.amount, 0)}
              </p>
            </div>

            <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("totalSpent")}
              </p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                {spentRewards.reduce((sum, r) => sum + r.amount, 0)}
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("totalTransactions")}
              </p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {rewards.length}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
