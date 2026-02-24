"use client";

import { useEffect, useState } from "react";

export default function AdminThemePage() {
  const [theme, setTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadTheme() {
      try {
        const response = await fetch("/api/theme");
        if (!response.ok) {
          setLoading(false);
          return;
        }
        const data = await response.json();
        if (!mounted) return;
        setTheme(data.theme);
        setLoading(false);
      } catch {
        if (!mounted) return;
        setLoading(false);
      }
    }
    loadTheme();
    return () => {
      mounted = false;
    };
  }, []);

  async function handleChange(path, value) {
    setTheme((previous) => {
      if (!previous) return previous;
      const updated = { ...previous };
      const [group, field] = path.split(".");
      updated[group] = {
        ...(previous[group] || {}),
        [field]: value,
      };
      return updated;
    });
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!theme) return;
    setSaving(true);
    setMessage("");
    try {
      const payload = {
        colors: theme.colors,
        fonts: theme.fonts,
        layout: theme.layout,
        buttons: theme.buttons,
        navbar: theme.navbar,
        footer: theme.footer,
        themeMode: theme.themeMode,
      };
      const response = await fetch("/api/theme", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setMessage("Unable to save theme.");
        setSaving(false);
        return;
      }
      const data = await response.json();
      setTheme(data.theme);
      setMessage("Theme saved.");
      setSaving(false);
    } catch {
      setMessage("Unable to save theme.");
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-zinc-900">Theme</h1>
        <p className="text-sm text-zinc-600">Loading theme settings…</p>
      </div>
    );
  }

  if (!theme) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-zinc-900">Theme</h1>
        <p className="text-sm text-red-600">
          Theme settings could not be loaded.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Theme</h1>
        <p className="text-sm text-zinc-600">
          Configure global colors, fonts, and layout for the website.
        </p>
      </div>
      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-zinc-900">Colors</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <ThemeColorInput
              label="Primary"
              value={theme.colors?.primary || ""}
              onChange={(value) => handleChange("colors.primary", value)}
            />
            <ThemeColorInput
              label="Secondary"
              value={theme.colors?.secondary || ""}
              onChange={(value) => handleChange("colors.secondary", value)}
            />
            <ThemeColorInput
              label="Background"
              value={theme.colors?.background || ""}
              onChange={(value) => handleChange("colors.background", value)}
            />
            <ThemeColorInput
              label="Text"
              value={theme.colors?.foreground || ""}
              onChange={(value) => handleChange("colors.foreground", value)}
            />
          </div>
        </section>

        <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-zinc-900">Layout</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-700">
                Mode
              </label>
              <select
                value={theme.layout?.mode || "full-width"}
                onChange={(event) =>
                  handleChange("layout.mode", event.target.value)
                }
                className="block w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              >
                <option value="full-width">Full width</option>
                <option value="boxed">Boxed</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-700">
                Max width (px)
              </label>
              <input
                type="number"
                min={800}
                max={1600}
                value={theme.layout?.maxWidth || 1200}
                onChange={(event) =>
                  handleChange("layout.maxWidth", Number(event.target.value))
                }
                className="block w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              />
            </div>
          </div>
        </section>

        <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-zinc-900">Theme mode</h2>
          <select
            value={theme.themeMode || "light"}
            onChange={(event) =>
              setTheme((previous) =>
                previous
                  ? {
                      ...previous,
                      themeMode: event.target.value,
                    }
                  : previous
              )
            }
            className="block w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 max-w-xs"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
            <option value="custom">Custom</option>
          </select>
        </section>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
          {message && (
            <p className="text-xs text-zinc-600" aria-live="polite">
              {message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

function ThemeColorInput({ label, value, onChange }) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-medium text-zinc-700">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value || "#ffffff"}
          onChange={(event) => onChange(event.target.value)}
          className="h-8 w-10 cursor-pointer rounded border border-zinc-300 bg-white"
        />
        <input
          type="text"
          value={value || ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder="#000000"
          className="flex-1 rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
        />
      </div>
    </div>
  );
}

