import { ViewTransition } from "react";
import { HomePage } from "@/components/pages/HomePage";

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <HomePage lang="en" />
    </ViewTransition>
  );
}
