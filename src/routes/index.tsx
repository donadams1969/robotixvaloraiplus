import { createFileRoute } from "@tanstack/react-router";
import { Scrollkeeper } from "@/components/scrollkeeper-app";

export const Route = createFileRoute("/")({ component: Scrollkeeper });
