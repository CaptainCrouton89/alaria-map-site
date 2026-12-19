import { AdminsManager } from '@/components/AdminsManager';

export const metadata = { title: 'Admins — Alaria Codex' };

export default function AdminsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      <h1 className="mb-2 text-2xl">Admins</h1>
      <p className="mb-8 text-sm opacity-80">
        Admins can edit codex entries. Send an invite to any email address. The person opens the link in that email and
        signs in with Google; the Google account they choose becomes an admin.
      </p>
      <AdminsManager />
    </main>
  );
}
