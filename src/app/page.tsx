import Link from "next/link";

export default function Index() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 p-8 text-lg">
      <h1 className="text-3xl font-semibold">Variante pagina principală</h1>
      <ul className="flex flex-col gap-3">
        <li>
          <Link className="underline underline-offset-4" href="/clasic">
            A — Clasic
          </Link>
        </li>
        <li>
          <Link className="underline underline-offset-4" href="/modern">
            B — Modern
          </Link>
        </li>
        <li>
          <Link className="underline underline-offset-4" href="/ekg">
            C — O zi de caravană (EKG)
          </Link>
        </li>
      </ul>
    </main>
  );
}
