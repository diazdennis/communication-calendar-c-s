"use client";

import classNames from "classnames";
import { ReactNode } from "react";
import { Navigation } from "@/components/shared/Navigation";

interface LayoutProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Layout({
  title,
  description,
  children,
  className,
}: LayoutProps) {
  return (
    <div className="min-h-screen text-slate-900">
      <Navigation />
      <main className="mx-auto flex w-full max-w-none flex-col gap-6 px-4 pb-12 pt-6 md:px-10 md:pt-8">
        {title && (
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="text-sm text-slate-600 md:text-base">
                {description}
              </p>
            )}
          </div>
        )}
        <div
          className={classNames(
            "w-full rounded-2xl bg-white/95 p-4 shadow-card ring-1 ring-slate-100 backdrop-blur md:p-6 glass-card",
            className
          )}
        >
          {children}
        </div>
      </main>
    </div>
  );
}

