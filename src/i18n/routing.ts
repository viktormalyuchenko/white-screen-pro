import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["en", "ru", "es"],
  defaultLocale: "en",
  localePrefix: "always",
});

// Эти функции помогут тебе делать редиректы и ссылки с учетом языка
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
