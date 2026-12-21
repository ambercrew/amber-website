import { renderToString } from "react-dom/server";
import { Root } from "./Root";
import type { PageId } from "./pages";

export function render(page: PageId) {
  return renderToString(<Root page={page} />);
}

export { SITE_URL } from "./constants";
export { pages, pageUrl } from "./pages";
