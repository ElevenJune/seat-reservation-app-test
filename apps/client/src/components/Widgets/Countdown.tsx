import { useState, useEffect, useRef } from "react";

interface CountdownProps {
  expiresAt: string;
  onTimeout: () => void;
}

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export const Countdown = ({ expiresAt, onTimeout }: CountdownProps) => {
  const [time, setTime] = useState(() => Date.now());
  const expiresAtDate = new Date(expiresAt).getTime();
  const timeleft = expiresAtDate - time;
  const expired = timeleft <= 0;
  const timeleftStr = formatRemaining(timeleft);

  // Keep the latest onTimeout in a ref: the parent may pass a new inline function
  // on every render, and the effect below must not re-run because of that.
  const onTimeoutRef = useRef(onTimeout);
  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  });

  useEffect(() => {
    if(expired) {
        onTimeoutRef.current();
        return;
    };
    const interval = setInterval(() => {
      setTime(Date.now());
    }, 1000);
    // Cleanup: stops the interval created by THIS run, before the next run and on unmount.
    return () => clearInterval(interval);
  },[expired]);

  return (
    <p className="eventSeat" hidden={expiresAt === ""}>{`${timeleftStr}`}</p>
  );
};
