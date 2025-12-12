import React, { createContext, useContext, useState } from "react";

const I18nContext = createContext();

const translations = {
  en: {
    title: "Gutenberg Project",
    desc: "A social cataloging website that allows you to freely search its database of books, annotations, and reviews.",
    categories: [
      "Fiction",
      "Drama",
      "Humor",
      "Politics",
      "Philosophy",
      "History",
      "Adventures",
    ],
    back: "Back",
    searchPlaceholder: "Search by title or author...",
  },
};

export function I18nProvider({ children }) {
  const [lang] = useState("en");
  return (
    <I18nContext.Provider value={{ loca: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
