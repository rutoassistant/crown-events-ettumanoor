"use client";
import { useEffect, useRef, useState } from "react";
import { Img } from "./Photo";

const DUR = 15000; // 15s per slide

export default function LiveFeed({ posts = [], handle = "crown_events_ettumanoor", profileUrl = "" }) {
  const N = posts.length;
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [ended, setEnded] = useState(false);

  const elapsedRef = useRef(0);
  const lastRef = useRef(0);
  const barsRef = useRef([]);
  const playingRef = useRef(true);
  const idxRef = useRef(0);
  const endedRef = useRef(false);
  const hoverRef = useRef(false);
  playingRef.current = playing;
  idxRef.current = idx;
  endedRef.current = ended;
  hoverRef.current = hover;

  // Auto-advance loop (runs once for the life of the component)
  useEffect(() => {
    if (N <= 1) return;
    let raf;
    const loop = (t) => {
      if (!lastRef.current) lastRef.current = t;
      const dt = t - lastRef.current;
      lastRef.current = t;

      // advance only when playing and not hovering and not ended
      if (playingRef.current && !hoverRef.current && !endedRef.current) {
        elapsedRef.current += dt;
        const p = Math.min(1, elapsedRef.current / DUR);
        const b = barsRef.current[idxRef.current];
        if (b) b.style.width = (p * 100).toFixed(2) + "%";

        if (p >= 1) {
          if (idxRef.current < N - 1) {
            setIdx(idxRef.current + 1);
            elapsedRef.current = 0;
            lastRef.current = 0;
          } else {
            setEnded(true);
            if (b) b.style.width = "100%";
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [N]);

  // Reset progress when the slide changes
  useEffect(() => {
    elapsedRef.current = 0;
    lastRef.current = 0;
    barsRef.current.forEach((b, i) => {
      if (b) b.style.width = i < idx ? "100%" : "0%";
    });
  }, [idx]);

  const prev = () => {
    if (N <= 1) return;
    const ni = (idxRef.current - 1 + N) % N;
    if (ni === idxRef.current) return;
    setEnded(false);
    setIdx(ni);
  };

  const next = () => {
    if (N <= 1) return;
    if (ended) {
      setEnded(false);
      setIdx(0);
      return;
    }
    setIdx((idxRef.current + 1) % N);
  };

  const replay = () => {
    setEnded(false);
    setIdx(0);
    elapsedRef.current = 0;
    lastRef.current = 0;
  };

  const toggle = () => setPlaying((p) => !p);

  if (!N) return null;
  const post = posts[idx];

  return (
    <div className="ig-caro" role="region" aria-roledescription="carousel" aria-label={`Live from ${handle}`}>
      {/* photo frame */}
      <div
        className="ig-caro__frame"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* tap zones: left half prev, right half next */}
        <span className="ig-zone ig-zone--prev" onClick={prev} aria-label="Previous post"></span>
        <span className="ig-zone ig-zone--next" onClick={next} aria-label="Next post"></span>

        {/* progress bars */}
        <div className="ig-bars" aria-hidden="true">
          {posts.map((_, i) => (
            <span key={i} className="ig-bar"><i ref={(el) => (barsRef.current[i] = el)} /></span>
          ))}
        </div>

        {/* slides */}
        <div className="ig-slides">
          {posts.map((p, i) => (
            <div key={i} className={"ig-slide" + (i === idx ? " ig-slide--on" : "")} aria-hidden={i !== idx}>
              <Img src={p.img} alt={`Crown Events Instagram post ${i + 1}`} loading="lazy" />
              <span className="ig-slide__scrim" aria-hidden="true" />
            </div>
          ))}
        </div>

        {/* replay overlay when we finish the feed */}
        {ended && (
          <div className="ig-replay" role="button" tabIndex={0} onClick={replay} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); replay(); } }}>
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-9-9c3.5 0 6.5 2 7.8 5" />
              <path d="M21 3v5h-5" />
            </svg>
            <span className="ig-replay__txt">Replay</span>
          </div>
        )}
      </div>

      {/* caption underneath the photo */}
      <div className="ig-cap">
        <span className="ig-cap__handle">@{handle}</span>
        <a className="ig-cap__link" href={post.url} target="_blank" rel="noopener noreferrer">View post &rarr;</a>
      </div>

      {/* controls */}
      {N > 1 && (
        <div className="ig-ctrl">
          <button className="ig-btn" onClick={prev} aria-label="Previous">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M15.41 7.41L14 6l-4 4 4 4 1.41-1.41L12.83 11H5v-2h7.17l-1.41-1.41z" transform="rotate(180 12 12)" /></svg>
          </button>
          <button className="ig-btn ig-btn--main" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing && !hover ? (
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>
          <button className="ig-btn" onClick={next} aria-label="Next">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M15.41 7.41L14 6l-4 4 4 4 1.41-1.41L12.83 11H5v-2h7.17l-1.41-1.41z" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}