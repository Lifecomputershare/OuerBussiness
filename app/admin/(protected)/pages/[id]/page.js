"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";

export default function PageBuilderPage() {
  const params = useParams();
  const id = params.id;

  const [page, setPage] = useState(null);
  const [theme, setTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [pageResponse, themeResponse] = await Promise.all([
          fetch(`/api/pages/${id}`),
          fetch("/api/theme"),
        ]);
        if (!pageResponse.ok) {
          setLoading(false);
          return;
        }
        const pageData = await pageResponse.json();
        const themeData = themeResponse.ok ? await themeResponse.json() : null;
        if (!mounted) return;
        setPage(pageData.page);
        setTheme(themeData?.theme || null);
        setLoading(false);
      } catch {
        if (!mounted) return;
        setLoading(false);
      }
    }
    if (id) {
      load();
    }
    return () => {
      mounted = false;
    };
  }, [id]);

  function updateSection(index, updates) {
    setPage((previous) => {
      if (!previous) return previous;
      const sections = Array.isArray(previous.sections)
        ? [...previous.sections]
        : [];
      sections[index] = {
        ...sections[index],
        ...updates,
      };
      return { ...previous, sections };
    });
  }

  function updateSectionContent(index, updates) {
    setPage((previous) => {
      if (!previous) return previous;
      const sections = Array.isArray(previous.sections)
        ? [...previous.sections]
        : [];
      const current = sections[index] || {};
      sections[index] = {
        ...current,
        content: {
          ...(current.content || {}),
          ...updates,
        },
      };
      return { ...previous, sections };
    });
  }

  function moveSection(index, direction) {
    setPage((previous) => {
      if (!previous) return previous;
      const sections = Array.isArray(previous.sections)
        ? [...previous.sections]
        : [];
      const newIndex = index + direction;
      if (newIndex < 0 || newIndex >= sections.length) {
        return previous;
      }
      const temp = sections[index];
      sections[index] = sections[newIndex];
      sections[newIndex] = temp;
      return { ...previous, sections };
    });
  }

  function addSection(type) {
    setPage((previous) => {
      if (!previous) return previous;
      const sections = Array.isArray(previous.sections)
        ? [...previous.sections]
        : [];
      sections.push({
        type,
        enabled: true,
        order: sections.length,
        content: {},
        settings: {},
      });
      return { ...previous, sections };
    });
  }

  async function handleSave() {
    if (!page) return;
    setSaving(true);
    setMessage("");
    try {
      const sectionsWithOrder = (page.sections || []).map((section, index) => ({
        ...section,
        order: index,
      }));
      const response = await fetch(`/api/pages/${page._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: page.title,
          slug: page.slug,
          path: page.path,
          status: page.status,
          isHome: page.isHome,
          sections: sectionsWithOrder,
          seo: page.seo,
        }),
      });
      if (!response.ok) {
        setMessage("Unable to save page.");
        setSaving(false);
        return;
      }
      const data = await response.json();
      setPage(data.page);
      setMessage("Page saved.");
      setSaving(false);
    } catch {
      setMessage("Unable to save page.");
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Page builder
        </h1>
        <p className="text-sm text-zinc-600">Loading page…</p>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Page builder
        </h1>
        <p className="text-sm text-red-600">Page not found.</p>
      </div>
    );
  }

  const sections = Array.isArray(page.sections) ? page.sections : [];

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <div className="w-full lg:w-80 space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">
            Page builder
          </h1>
          <p className="text-sm text-zinc-600">
            Enable sections, adjust order, and edit key content.
          </p>
        </div>
        <div className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-zinc-900">Sections</h2>
          <div className="space-y-2">
            {sections.length === 0 ? (
              <p className="text-xs text-zinc-500">
                No sections yet. Add one below.
              </p>
            ) : (
              sections.map((section, index) => (
                <div
                  key={index}
                  className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-zinc-600">
                      {section.type}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveSection(index, -1)}
                        className="rounded border border-zinc-300 px-2 py-1 text-[10px] text-zinc-700 hover:bg-zinc-100"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSection(index, 1)}
                        className="rounded border border-zinc-300 px-2 py-1 text-[10px] text-zinc-700 hover:bg-zinc-100"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-zinc-700">
                    <input
                      type="checkbox"
                      checked={section.enabled !== false}
                      onChange={(event) =>
                        updateSection(index, { enabled: event.target.checked })
                      }
                      className="h-3 w-3 rounded border-zinc-300"
                    />
                    Visible
                  </label>
                  {section.type === "hero" && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Headline"
                        value={section.content?.title || ""}
                        onChange={(event) =>
                          updateSectionContent(index, {
                            title: event.target.value,
                          })
                        }
                        className="w-full rounded-md border border-zinc-300 px-2 py-1 text-xs text-zinc-900"
                      />
                      <textarea
                        rows={3}
                        placeholder="Subheading"
                        value={section.content?.subtitle || ""}
                        onChange={(event) =>
                          updateSectionContent(index, {
                            subtitle: event.target.value,
                          })
                        }
                        className="w-full rounded-md border border-zinc-300 px-2 py-1 text-xs text-zinc-900"
                      />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {["hero", "services", "features", "portfolio", "testimonials", "gallery", "cta"].map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => addSection(type)}
                  className="rounded-full border border-dashed border-zinc-300 px-3 py-1 text-[11px] text-zinc-700 hover:bg-zinc-100"
                >
                  + {type}
                </button>
              )
            )}
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save page"}
          </button>
          {message && (
            <p className="text-xs text-zinc-600" aria-live="polite">
              {message}
            </p>
          )}
        </div>
      </div>
      <div className="flex-1 rounded-xl border border-zinc-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
          <span>Live preview</span>
        </div>
        <div className="overflow-auto rounded-lg border border-zinc-200 bg-white">
          <PageRenderer page={page} theme={theme || {}} />
        </div>
      </div>
    </div>
  );
}

