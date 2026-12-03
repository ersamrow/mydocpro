import { createContext, useContext, useMemo } from "react";
import { localizeHref } from "../src/localization.js";
import { translate } from "../src/hi-messages.js";

const LocaleContext = createContext({
  locale: "en",
  t: (text, values) => translate(text, values, "en"),
  href: (path) => localizeHref(path, "en"),
});
export function LocaleProvider({ locale = "en", children }) {
  const value = useMemo(
    () => ({
      locale,
      t: (text, values) => translate(text, values, locale),
      href: (path) => localizeHref(path, locale),
    }),
    [locale],
  );
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}
export function useLocale() {
  return useContext(LocaleContext);
}
