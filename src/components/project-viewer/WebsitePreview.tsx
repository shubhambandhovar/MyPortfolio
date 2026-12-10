import { useEffect, useState } from 'react';

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: 'w-full',
  tablet: 'w-[768px] max-w-full',
  mobile: 'w-[390px] max-w-full',
};

const PHOTOGRAPHY_PAGES = [
  { label: 'Home', path: '/project-demos/photography/index.html' },
  { label: 'Portfolio Gallery', path: '/project-demos/photography/portfolio.html' },
  { label: 'Contact', path: '/project-demos/photography/contact.html' },
  { label: 'Login UI', path: '/project-demos/photography/login.html' },
  { label: 'Signup UI', path: '/project-demos/photography/signup.html' },
];

export default function WebsitePreview({
  url,
  title,
  isLocalStaticSite = false,
  sandboxPermissions = 'allow-scripts allow-popups allow-forms',
}: {
  url: string;
  title: string;
  isLocalStaticSite?: boolean;
  sandboxPermissions?: string;
}) {
  const [activeUrl, setActiveUrl] = useState(url);
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [slowNotice, setSlowNotice] = useState(false);

  useEffect(() => {
    setActiveUrl(url);
    setLoading(true);
    setSlowNotice(false);
  }, [url]);

  useEffect(() => {
    if (!loading) {
      setSlowNotice(false);
      return;
    }
    const timer = window.setTimeout(() => setSlowNotice(true), 6000);
    return () => window.clearTimeout(timer);
  }, [loading, activeUrl, reloadKey]);

  const effectiveSandbox = isLocalStaticSite
    ? 'allow-scripts allow-popups'
    : sandboxPermissions;

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-ink-2 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {isLocalStaticSite ? (
            PHOTOGRAPHY_PAGES.map((pg) => (
              <button
                key={pg.path}
                type="button"
                onClick={() => {
                  setActiveUrl(pg.path);
                  setLoading(true);
                }}
                className={`focus-ring rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  activeUrl === pg.path
                    ? 'bg-crimson text-white'
                    : 'bg-white/5 text-mist hover:bg-white/10 hover:text-bone'
                }`}
              >
                {pg.label}
              </button>
            ))
          ) : (
            <span className="max-w-[260px] truncate rounded-md bg-black/50 px-2.5 py-1 font-mono text-[11px] text-mist sm:max-w-md">
              {activeUrl}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center rounded-lg border border-white/10 bg-ink p-0.5 sm:inline-flex" role="group" aria-label="Viewport size">
            {(['desktop', 'tablet', 'mobile'] as ViewportSize[]).map((vp) => (
              <button
                key={vp}
                type="button"
                aria-pressed={viewport === vp}
                onClick={() => setViewport(vp)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize transition ${
                  viewport === vp ? 'bg-bone text-ink' : 'text-mist hover:text-bone'
                }`}
              >
                {vp}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setReloadKey((k) => k + 1);
            }}
            className="focus-ring rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-bone hover:bg-white/15"
          >
            ↻ Reload
          </button>

          <a
            href={activeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-md border border-crimson-2/60 bg-crimson/85 px-3 py-1 text-xs font-semibold text-white hover:bg-crimson"
          >
            {isLocalStaticSite ? 'Open Demo Tab ↗' : 'Visit Live Website ↗'}
          </a>
        </div>
      </div>

      {/* Sandboxed Frame */}
      <div className="relative flex min-h-[62vh] flex-1 justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050508]">
        {loading && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ink/85 backdrop-blur-sm">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
            <p className="text-xs font-medium text-mist">Loading sandboxed preview for {title}...</p>
            {slowNotice && !isLocalStaticSite && (
              <p className="max-w-md px-4 text-center text-[11px] text-amber-200/90">
                If the external deployment blocks embedding or is waking from cold start, use Visit Live Website above.
              </p>
            )}
          </div>
        )}

        <iframe
          key={`${activeUrl}-${reloadKey}`}
          src={activeUrl}
          title={`${title} live preview`}
          sandbox={effectiveSandbox}
          referrerPolicy="no-referrer"
          loading="eager"
          onLoad={() => setLoading(false)}
          className={`h-full min-h-[62vh] bg-white transition-all duration-300 ${VIEWPORT_WIDTHS[viewport]}`}
        />
      </div>
    </div>
  );
}
