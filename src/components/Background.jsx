import { backgrounds } from './backgrounds';
import { memo, useEffect, useRef, useState } from 'react';
import './Background.css';

const lines = Array.from({ length: 23 }, (_, i) => i - 11);

const Artwork = memo(function Artwork({ mode }) {
  if (mode === 'solid') return null;
  if (mode === 'soft') return <div className="liquid-light" />;
  return (
    <svg className="ambient-art globe" viewBox="0 0 1200 800"
      fill="none" stroke="currentColor" strokeWidth="1.1">
        <g transform="translate(600 400) rotate(-24)">
          <circle r="350" />
          {lines.map(i => (
            <g key={i}>
              {i > 0 && <ellipse rx={i * 30} ry="350" />}
              <ellipse cy={i * 30} rx={Math.sqrt(350 ** 2 - (i * 30) ** 2)} ry="13" />
            </g>
          ))}
        </g>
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

  const clip = backgrounds.find(item => item.id === mode)?.clip;
  const showVideo = clip && !limited && !failed;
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
        <video ref={video} muted loop playsInline preload="none" src={`/motion/${mode}.mp4`} poster={`/motion/${mode}.jpg`}
          className="size-full object-cover opacity-35" onError={() => setFailed(true)} />
      ) : clip ? (
        <img src={`/motion/${mode}.jpg`} alt="" className="size-full object-cover opacity-30" />
      ) : <Artwork mode={mode} />}
    </div>
  );
}
