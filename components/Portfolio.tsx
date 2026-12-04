"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { kinds, projects as allProjects, type Project } from "@/lib/projects";


const fmt = (s: number) => {
  if (!isFinite(s)) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export default function Portfolio({ moreCard = false, filters = false }: { moreCard?: boolean; filters?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const projects = filter === "All" ? allProjects : allProjects.filter((p) => p.kind === filter);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  return (
    <>
      {filters && (
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", ...kinds].map((k) => (
            <button key={k} type="button" className={k === filter ? "filter active" : "filter"} onClick={() => setFilter(k)}>
              {k}
            </button>
          ))}
        </div>
      )}
      <div className="work-grid">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className="work-card"
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setOpen(i);
            }}
            aria-label={`Play ${p.title}`}
          >
            <div className="work-thumb">
              {p.youtube ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`https://i.ytimg.com/vi/${p.youtube}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
              ) : (
                <video
                  src={`${p.src}#t=0.8`}
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  disablePictureInPicture
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0.8;
                  }}
                />
              )}
              <span className="work-play" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24"><path d="M8 5 L19 12 L8 19 Z" fill="#f4f4f6" /></svg>
              </span>
              <span className="work-dur">{p.duration}</span>
            </div>
            <div className="work-body">
              <span className="kind">{p.kind}</span>
              <h3>{p.title}</h3>
            </div>
          </button>
        ))}
        {moreCard && (
          <Link href="/portfolio" className="work-more dotgrid">
            <span className="eyebrow">Full portfolio</span>
            <h3>There&apos;s more where this came from.</h3>
            <p>Browse every 3D, 2D and design project we&apos;ve built, from product reveals to full brand animations.</p>
            <span className="btn primary">View all projects <span className="btn-arrow" aria-hidden="true">→</span></span>
          </Link>
        )}
      </div>

      {open !== null && <Modal projects={projects} index={open} onClose={close} onChange={setOpen} />}
    </>
  );
}

function Modal({ projects, index, onClose, onChange }: { projects: Project[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const p = projects[index];
  const [rw, rh] = p.format.match(/(\d+):(\d+)/)?.slice(1).map(Number) ?? [9, 16];
  const ratio = `${rw} / ${rh}`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);

  const go = useCallback(
    (d: number) => onChange((index + d + projects.length) % projects.length),
    [index, onChange, projects.length]
  );

  // lock scroll, focus close button
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON" && (e.target as HTMLElement).tagName !== "INPUT") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // new video: restart
  useEffect(() => {
    setTime(0);
    setDur(0);
    const v = videoRef.current;
    if (!v) return; // YouTube embeds autoplay on their own
    v.currentTime = 0;
    v.play().then(() => setPlaying(true)).catch(() => {
      // autoplay with sound blocked -> fall back to muted playback
      v.muted = true;
      setMuted(true);
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    });
  }, [index]);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true));
    else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={p.title} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f4f4f6" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5 L19 19 M19 5 L5 19" /></svg>
        </button>

        <div className="player">
          {p.youtube ? (
            <iframe
              key={p.slug}
              className="player-yt"
              style={{ aspectRatio: ratio }}
              src={`https://www.youtube-nocookie.com/embed/${p.youtube}?autoplay=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${p.youtube}`}
              title={p.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <>
              <video
                ref={videoRef}
                key={p.slug}
                src={p.src}
                playsInline
                loop
                preload="auto"
                disablePictureInPicture
                disableRemotePlayback
                controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
                onContextMenu={(e) => e.preventDefault()}
                onClick={toggle}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
              />
              <div className="controls">
                <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="ctl">
                  {playing ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#f4f4f6"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#f4f4f6"><path d="M8 5 L19 12 L8 19 Z" /></svg>
                  )}
                </button>
                <span className="time">{fmt(time)}</span>
                <input
                  type="range"
                  className="seek"
                  min={0}
                  max={dur || 1}
                  step={0.05}
                  value={time}
                  aria-label="Seek"
                  style={{ ["--p" as string]: `${dur ? (time / dur) * 100 : 0}%` }}
                  onChange={(e) => {
                    const t = Number(e.target.value);
                    if (videoRef.current) videoRef.current.currentTime = t;
                    setTime(t);
                  }}
                />
                <span className="time">{fmt(dur)}</span>
                <button
                  type="button"
                  className="ctl"
                  aria-label={muted ? "Unmute" : "Mute"}
                  onClick={() => {
                    const v = videoRef.current;
                    if (!v) return;
                    v.muted = !v.muted;
                    setMuted(v.muted);
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f4f4f6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9v6h4l5 4V5L8 9H4Z" />
                    {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>

        <aside className="modal-info">
          <span className="kind">{p.kind}</span>
          <h3>{p.title}</h3>
          <p>{p.blurb}</p>
          <dl>
            <div><dt>Length</dt><dd>{p.duration}</dd></div>
            <div><dt>Format</dt><dd>{p.format}</dd></div>
            <div><dt>Project</dt><dd>{index + 1} of {projects.length}</dd></div>
          </dl>
          <div className="modal-nav">
            <button type="button" className="btn" onClick={() => go(-1)}>← Prev</button>
            <button type="button" className="btn" onClick={() => go(1)}>Next →</button>
          </div>
          <Link href="/contact" className="btn primary" onClick={onClose}>Start a similar project <span className="btn-arrow" aria-hidden="true">→</span></Link>
        </aside>
      </div>
    </div>
  );
}
