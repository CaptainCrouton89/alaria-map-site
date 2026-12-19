export const metadata = { title: 'Privacy — Alaria Codex' };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      <h1 className="mb-6 text-2xl">Privacy</h1>
      <p className="mb-4">
        The Alaria Codex lets you sign in with Google. When you do, the site receives your name, email address and
        profile picture from Google. It uses them only to show that you are signed in and to decide whether you may edit
        codex entries.
      </p>
      <p className="mb-4">
        This information is kept in a signed cookie in your browser for up to 30 days. The site does not store it in a
        database, share it, or use it for advertising. If you edit an entry, your name and email are recorded as the
        author of that change in the codex&apos;s version history.
      </p>
      <p className="mb-4">
        Map purchases are processed by Stripe under Stripe&apos;s own privacy policy.
      </p>
      <p>Questions: rhyneer.silas@gmail.com</p>
    </main>
  );
}
