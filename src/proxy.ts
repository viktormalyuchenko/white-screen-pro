import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Важно: matcher должен покрывать все локали
  matcher: ["/", "/(ru|en|es)/:path*"],
};
