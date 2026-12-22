import Link from "next/link";

/** A 404 does not know which language was asked for, so it speaks both. */
export default function NotFound() {
  return (
    <main className="page-width flex min-h-svh flex-col justify-center pb-28">
      <h1 className="section-title">Page not found</h1>
      <p lang="fr" className="mt-3 text-xl text-muted-foreground">Page introuvable</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded-xl bg-foreground px-5 py-3 font-medium text-background">Back to the home page</Link>
        <Link href="/fr" lang="fr" className="rounded-xl border border-foreground/25 px-5 py-3 font-medium">Retour à l&apos;accueil</Link>
      </div>
    </main>
  );
}
