import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function AdminProtectedLayout({ children }) {
  const user = await getCurrentUser();

  if (!user || (user.role !== "admin" && user.role !== "editor")) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white">
              W
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">
                WebsiteForBusiness CMS
              </p>
              <p className="text-xs text-zinc-500">
                Signed in as {user.email}
              </p>
            </div>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-zinc-600 hover:text-zinc-900">
              View site
            </Link>
          </nav>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl px-6 py-6 gap-6">
        <aside className="w-52 shrink-0">
          <nav className="space-y-1 text-sm">
            <AdminNavLink href="/admin">Dashboard</AdminNavLink>
            <AdminNavLink href="/admin/pages">Pages</AdminNavLink>
            <AdminNavLink href="/admin/theme">Theme</AdminNavLink>
            <AdminNavLink href="/admin/media">Media</AdminNavLink>
            <AdminNavLink href="/admin/content">Content</AdminNavLink>
          </nav>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

function AdminNavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-md px-3 py-2 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
    >
      <span>{children}</span>
    </Link>
  );
}

