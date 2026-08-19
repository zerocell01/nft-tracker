"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Project, ProjectStatus } from "@/lib/types";
import ProjectCard from "@/app/components/ProjectCard";
import ProjectForm from "@/app/components/ProjectForm";
import FilterBar from "@/app/components/FilterBar";
import NotificationBell from "@/app/components/NotificationBell";
import ThemeToggle from "@/app/components/ThemeToggle";
import { useNow } from "@/lib/useNow";

function nearestDate(p: Project, now: number): number {
  const dates = [p.wlDate, p.publicMintDate]
    .filter((d): d is string => !!d)
    .map((d) => new Date(d).getTime());

  if (dates.length === 0) return Infinity;

  const upcoming = dates.filter((d) => d >= now).sort((a, b) => a - b)[0];
  if (upcoming !== undefined) return upcoming;

  // all dates are past: push below every upcoming project, most recent past first
  return Number.MAX_SAFE_INTEGER - Math.max(...dates);
}

export default function Home() {
  const now = useNow(30_000);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "ALL">("ALL");
  const [timezone, setTimezone] = useState("LOCAL");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function loadProjects() {
    setLoading(true);
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    void loadProjects();
  }, []);

  const visible = useMemo(() => {
    const nowMs = now.getTime();
    return projects
      .filter((p) => (statusFilter === "ALL" ? true : p.status === statusFilter))
      .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => nearestDate(a, nowMs) - nearestDate(b, nowMs));
  }, [projects, search, statusFilter, now]);

  async function handleCreate(data: Partial<Project>) {
    await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setFormOpen(false);
    await loadProjects();
  }

  async function handleUpdate(data: Partial<Project>) {
    if (!editing) return;
    await fetch(`/api/projects/${editing.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setEditing(null);
    await loadProjects();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    await loadProjects();
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setImporting(true);
    try {
      const text = await file.text();
      const res = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "text/csv" },
        body: text,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(`Import failed: ${err.error ?? res.statusText}`);
        return;
      }
      const result = await res.json();
      alert(`Imported ${result.imported} project(s).`);
      await loadProjects();
    } catch {
      alert("Import failed: could not read the CSV file.");
    } finally {
      setImporting(false);
    }
  }

  const modalOpen = formOpen || !!editing;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              N
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                NFT Project Tracker
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {projects.length} project{projects.length === 1 ? "" : "s"} tracked
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell projects={projects} now={now} />
            <ThemeToggle />
            <a
              href="/api/export"
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
            >
              Export
            </a>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors disabled:opacity-50"
            >
              {importing ? "Importing..." : "Import"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              onClick={() => setFormOpen(true)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none"
            >
              + Add Project
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            timezone={timezone}
            onTimezoneChange={setTimezone}
          />
        </div>

        {loading ? (
          <p className="text-slate-500 dark:text-slate-400 text-sm">Loading...</p>
        ) : visible.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            <p className="text-slate-500 dark:text-slate-400 text-sm">No projects yet. Add one to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                timezone={timezone}
                now={now}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              {editing ? "Edit Project" : "Add Project"}
            </h2>
            <ProjectForm
              initial={editing}
              onSubmit={editing ? handleUpdate : handleCreate}
              onCancel={() => {
                setFormOpen(false);
                setEditing(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
