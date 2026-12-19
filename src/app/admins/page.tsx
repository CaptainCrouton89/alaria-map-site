import { AdminsManager } from '@/components/AdminsManager';

export const metadata = { title: 'Admins — Alaria Codex' };

export default function AdminsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      <h1 className="mb-2 text-2xl">Admins</h1>
      <p className="mb-8 text-sm opacity-80">
        Admins can edit codex entries. To invite someone, add their Google email address; they become an admin the next
        time they sign in with Google on this site.
      </p>
      <AdminsManager />
    </main>
  );
}
