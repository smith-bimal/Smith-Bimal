import { backgrounds } from './backgrounds';
import { useEffect, useRef, useState } from 'react';
import './Background.css';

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
    <div aria-hidden="true" className={`ambient-bg ${color} ${clip ? 'motion-tint' : ''}`} data-paused={hidden || limited}>
      {showVideo ? (
        <video ref={video} muted loop playsInline preload="none" src={`/motion/${mode}.mp4`} poster={`/motion/${mode}.jpg`}
          className="size-full object-cover" onError={() => setFailed(true)} />
      ) : clip ? (
        <img src={`/motion/${mode}.jpg`} alt="" className="size-full object-cover" />
      ) : <div className={mode === 'gradient' ? 'liquid-light' : 'size-full preview-solid'} />}
    </div>
  );
}
