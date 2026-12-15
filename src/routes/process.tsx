import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/process")({
  component: () => <Navigate to="/engagement" replace />,
});
