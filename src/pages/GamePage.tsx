"use client";

import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useGame } from "../context/GameContext";
import Scratchcard from "../components/Scratchcard";
import SpinWheel from "../components/SpinWheel";
import ThemeToggle from "../components/ThemeToggle";
import { useTranslation } from "react-i18next";

export default function GamePage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const gameType = searchParams.get("type") || "scratchcard";
  const navigate = useNavigate();
  const { updateWallet } = useAuth();
  const { addReward } = useGame();

  const rewards = [
    { label: "50 Points", amount: 50 },
    { label: "100 Points", amount: 100 },
    { label: "75 Points", amount: 75 },
    { label: "150 Points", amount: 150 },
    { label: "25 Points", amount: 25 },
    { label: "200 Points", amount: 200 },
  ];

  const handleGameReward = (amount: number, label: string) => {
    updateWallet(amount);
    addReward({
      amount,
      type: "points",
      status: "earned",
      description: `Won ${label} from ${
        gameType === "scratchcard" ? "Scratchcard" : "Spin the Wheel"
      }`,
    });
  };

  const handleScratchcardReveal = () => {
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
    handleGameReward(randomReward.amount, randomReward.label);
  };

  const handleSpinComplete = (segment: { label: string; amount: number }) => {
    handleGameReward(segment.amount, segment.label);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-gray-800 dark:to-gray-700 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">
            {gameType === "scratchcard"
              ? t("header.scratchcard")
              : t("header.spinwheel")}
          </h1>

          <div className="flex justify-between gap-x-10">
            <button
              onClick={() => navigate("/dashboard")}
              className="px-4 py-2 bg-white text-black dark:bg-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg font-semibold transition"
            >
              {t("backToDashboard")}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors duration-300">
          <div className="flex justify-center">
            {gameType === "scratchcard" ? (
              <Scratchcard
                reward="Mystery Prize"
                amount={100}
                onReveal={handleScratchcardReveal}
              />
            ) : (
              <SpinWheel onSpinComplete={handleSpinComplete} />
            )}
          </div>
        </div>

        <div className="mt-8 bg-blue-50 dark:bg-gray-700 border-l-4 border-blue-600 dark:border-gray-500 p-6 rounded transition-colors duration-300">
          <h3 className="font-bold text-blue-900 dark:text-gray-100 mb-2">
            {t("scratchcards.howToPlayTitle")}
          </h3>
          <p className="text-blue-800 dark:text-gray-300">
            {gameType === "scratchcard"
              ? t("scratchcards.howToPlayText")
              : t("spinwheel.howToPlayText")}
          </p>
        </div>
      </main>
    </div>
  );
}
