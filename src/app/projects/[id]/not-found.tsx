import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-extrabold text-foreground mb-4">Project Not Found</h1>
      <p className="text-brand-text-muted mb-8 max-w-sm">
        The case study you are looking for does not exist or has been relocated.
      </p>
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-foreground text-background font-bold shadow-md hover:opacity-90"
      >
        <ArrowLeft size={16} />
        All projects
      </Link>
    </div>
  );
}
