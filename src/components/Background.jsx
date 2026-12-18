import { memo, useEffect, useRef, useState } from 'react';
import './Background.css';

const lines = Array.from({ length: 23 }, (_, i) => i - 11);

const Artwork = memo(function Artwork({ mode }) {
  if (mode === 'solid') return null;
  if (mode === 'liquid') return <div className="liquid-light" />;
  const globe = mode === 'globe';
  return (
    <svg className={'ambient-art ' + mode} viewBox="0 0 1200 800"
      fill="none" stroke="currentColor" strokeWidth="1.1">
      {globe ? (
        <g transform="translate(600 400) rotate(-24)">
          <circle r="350" />
          {lines.map(i => (
            <g key={i}>
              {i > 0 && <ellipse rx={i * 30} ry="350" />}
              <ellipse cy={i * 30} rx={Math.sqrt(350 ** 2 - (i * 30) ** 2)} ry="13" />
            </g>
          ))}
        </g>
      ) : lines.map(i => {
        if (mode === 'orb') return (
          <ellipse key={i} cx="600" cy="400" rx="345" ry="176"
            transform={`rotate(${i * 7.8} 600 400)`} />
        );
        const offset = i * 14;
        return <path key={i} d={mode === 'strings'
          ? `M-100 ${370 + offset} C340 ${-220 - offset} 720 ${1150 + offset} 1300 ${380 - offset}`
          : `M-100 ${440 + offset} C320 ${-70 + offset} 610 ${930 - offset / 2} 1300 ${270 + offset}`} />;
      })}
    </svg>
  );
});

export default function Background({ mode, color }) {
  const video = useRef(null);
  const [hidden, setHidden] = useState(document.hidden);
  const [limited, setLimited] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const update = () => setLimited(media.matches || !!connection?.saveData);
    const visibility = () => setHidden(document.hidden);
    media.addEventListener('change', update);
    connection?.addEventListener('change', update);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const showVideo = mode === 'video' && !limited && !failed;
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (hidden) player.pause();
    else player.play().catch(error => {
      if (error.name !== 'AbortError' && video.current === player) setFailed(true);
    });
  }, [showVideo, hidden]);

  return (
    <div aria-hidden="true" className={`ambient-bg ${color}`} data-paused={hidden || limited}>
      {showVideo ? (
        <video ref={video} muted loop playsInline preload="none" src="/video4.mp4"
          className="size-full object-cover opacity-30" onError={() => setFailed(true)} />
      ) : <Artwork mode={mode === 'video' ? 'liquid' : mode} />}
    </div>
  );
}
