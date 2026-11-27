import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/cubaanalytics")({
  beforeLoad: () => { throw redirect({to:"/portfolio/intelligence",statusCode:301}); },
});
