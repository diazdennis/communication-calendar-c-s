"use client";

import { useEffect, useState } from "react";
import { Layout } from "@/components/shared/Layout";
import { CommunicationForm } from "@/components/communication/CommunicationForm";
import { CommunicationList } from "@/components/communication/CommunicationList";
import { Communication } from "@/lib/types/communication";
import { loadCommunications, saveCommunications } from "@/lib/data/storage";
import { mockCommunications } from "@/lib/data/mockData";

export default function CommunicationPage() {
  const [items, setItems] = useState<Communication[]>(() => {
    const data = loadCommunications();
    if (data.length) return data;
    const seeded = mockCommunications();
    saveCommunications(seeded);
    return seeded;
  });
  const [selected, setSelected] = useState<Communication | null>(null);

  const upsert = (item: Communication) => {
    setItems((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      const next = exists
        ? prev.map((p) => (p.id === item.id ? item : p))
        : [...prev, item];
      saveCommunications(next);
      return next;
    });
  };

  useEffect(() => {
    const stored = loadCommunications();
    if (!stored.length && items.length) {
      saveCommunications(items);
    }
  }, [items]);

  const handleDelete = (id: string) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveCommunications(next);
      if (selected?.id === id) setSelected(null);
      return next;
    });
  };

  return (
    <Layout
      title="Communication"
      description="Capture and review patient communication records with filters, search, and mobile cards."
      className="bg-transparent p-0 shadow-none"
    >
      <div className="grid gap-4 lg:grid-cols-[1fr,1.2fr]">
        <CommunicationForm
          onSubmit={upsert}
          selected={selected}
          onResetSelection={() => setSelected(null)}
        />
        <CommunicationList
          items={items}
          onEdit={(item) => setSelected(item)}
          onDelete={handleDelete}
        />
      </div>
    </Layout>
  );
}

