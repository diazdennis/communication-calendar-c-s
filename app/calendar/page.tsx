"use client";

import { Layout } from "@/components/shared/Layout";
import { CalendarView } from "@/components/calendar/CalendarView";

export default function CalendarPage() {
  return (
    <Layout
      title="Calendar"
      description="Book events, assign colors, and manage appointments with mobile-friendly views."
      className="bg-transparent p-0 shadow-none"
    >
      <CalendarView />
    </Layout>
  );
}

