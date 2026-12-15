import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";

export default function NotFound() {
  return (
    <section className="glow-bg flex min-h-[80vh] flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
      <p className="font-mono2 accent text-8xl font-bold sm:text-9xl">404</p>
      <h1 className="font-mono2 mt-4 text-2xl font-bold">Page not found</h1>
      <p className="muted mt-3 max-w-md">The page you are looking for does not exist or has been moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary"><ArrowLeft size={16} /> Go Home</Link>
        <Link href="/projects" className="btn-ghost"><FolderOpen size={16} /> Browse Projects</Link>
      </div>
    </section>
  );
}
