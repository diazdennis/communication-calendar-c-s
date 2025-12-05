import Link from "next/link";
import { Layout } from "@/components/shared/Layout";
import { Calendar, MessageSquare } from "lucide-react";

const cards = [
  {
    title: "Calendar",
    description:
      "Book and color-code appointments with smooth interactions and clean views.",
    href: "/calendar",
    icon: Calendar,
    accent: "from-primary-100/80 via-white to-primary-50/60",
  },
  {
    title: "Communication",
    description:
      "Log patient interactions with mobile cards, filters, and responsive tables.",
    href: "/communication",
    icon: MessageSquare,
    accent: "from-secondary-100/80 via-white to-secondary-50/60",
  },
];

export default function Home() {
  return (
    <Layout
      title="Welcome"
      description="Access the Calendar and Communication tools designed for mobile-first workflows."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-4 shadow-soft ring-1 ring-transparent transition hover:-translate-y-1 hover:shadow-card hover:ring-primary-100"
          >
            <div
              className={`absolute inset-0 -z-10 bg-gradient-to-br ${card.accent}`}
            />
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-soft transition group-hover:scale-105">
                <card.icon className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600">{card.description}</p>
              </div>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary-700 transition group-hover:translate-x-1">
              Open {card.title}
              <span aria-hidden>→</span>
            </p>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
