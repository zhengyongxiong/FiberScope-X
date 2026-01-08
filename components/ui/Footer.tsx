export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800 bg-zinc-950 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} FiberScope-X · AxonGuard. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
            Private demo site for judging review
          </span>
        </div>
      </div>
    </footer>
  );
}
