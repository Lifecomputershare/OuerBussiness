"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminPagesIndexPage() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [path, setPath] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadPages() {
      try {
        const response = await fetch("/api/pages");
        if (!response.ok) {
          setError("Unable to load pages.");
          setLoading(false);
          return;
        }
        const data = await response.json();
        if (!mounted) return;
        setPages(data.pages || []);
        setLoading(false);
      } catch {
        if (!mounted) return;
        setError("Unable to load pages.");
        setLoading(false);
      }
    }
    loadPages();
    return () => {
      mounted = false;
    };
  }, []);

  function autoSlugFromTitle(nextTitle) {
    setTitle(nextTitle);
    if (!slug) {
      const generated = nextTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setSlug(generated);
      setPath(`/${generated || ""}`);
    }
  }

  async function handleCreate(event) {
    event.preventDefault();
    setCreating(true);
    setError("");
    try {
      const response = await fetch("/api/pages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          slug,
          path: path || `/${slug}`,
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message || "Unable to create page.");
        setCreating(false);
        return;
      }
      const data = await response.json();
      setPages((previous) => [data.page, ...previous]);
      setTitle("");
      setSlug("");
      setPath("");
      setCreating(false);
    } catch {
      setError("Unable to create page.");
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Pages</h1>
          <p className="text-sm text-zinc-600">
            Create pages and open them in the visual page builder.
          </p>
        </div>
      </div>

      <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-zinc-900">
          Create page
        </h2>
        <form
          onSubmit={handleCreate}
          className="grid gap-3 sm:grid-cols-4 items-end"
        >
          <div className="space-y-1 sm:col-span-2">
            <label className="block text-xs font-medium text-zinc-700">
              Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(event) => autoSlugFromTitle(event.target.value)}
              className="block w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-zinc-700">
              Slug
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              className="block w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-zinc-700">
              Path
            </label>
            <input
              type="text"
              required
              value={path}
              onChange={(event) => setPath(event.target.value)}
              className="block w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
          </div>
          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {creating ? "Creating…" : "Create"}
          </button>
        </form>
        {error && (
          <p className="text-xs text-red-600" aria-live="polite">
            {error}
          </p>
        )}
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-zinc-900">Existing pages</h2>
        {loading ? (
          <p className="text-sm text-zinc-600">Loading pages…</p>
        ) : pages.length === 0 ? (
          <p className="text-sm text-zinc-600">No pages created yet.</p>
        ) : (
          <div className="divide-y divide-zinc-100 text-sm">
            {pages.map((page) => (
              <div
                key={page.id}
                className="flex items-center justify-between gap-4 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-zinc-900">
                    {page.title}
                  </p>
                  <p className="truncate text-xs text-zinc-500">
                    {page.path} · {page.status}
                    {page.isHome ? " · Home" : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/pages/${page.id}`}
                    className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
                  >
                    Edit
                  </Link>
                  <Link
                    href={page.path}
                    className="text-xs text-zinc-500 hover:text-zinc-800"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

