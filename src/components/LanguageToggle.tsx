"use client";
import { useTranslation } from "react-i18next";

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  return (
    <div className="flex gap-x-5">
      {" "}
      <button
        onClick={() => i18n.changeLanguage("hi")}
        className="px-4 py-2 bg-white text-black dark:bg-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg font-semibold transition"
      >
        हिंदी
      </button>
      <button
        onClick={() => i18n.changeLanguage("en")}
        className="px-4 py-2 bg-white text-black dark:bg-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg font-semibold transition"
      >
        English
      </button>
    </div>
  );
};

export default LanguageToggle;
