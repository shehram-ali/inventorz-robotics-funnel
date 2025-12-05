import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface CountdownTimerProps {
  initialSeconds: number;
  onExpire?: () => void;
}

const CountdownTimer = ({ initialSeconds, onExpire }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft <= 0) {
      onExpire?.();
      navigate("/expired");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onExpire, navigate]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center justify-center gap-4">
      <div className="countdown-box">
        <div className="text-3xl md:text-4xl font-bold text-gold">{String(hours).padStart(2, "0")}</div>
        <div className="text-sm text-muted-foreground">Hours</div>
      </div>
      <span className="text-3xl text-gold">:</span>
      <div className="countdown-box">
        <div className="text-3xl md:text-4xl font-bold text-gold">{String(minutes).padStart(2, "0")}</div>
        <div className="text-sm text-muted-foreground">Minutes</div>
      </div>
      <span className="text-3xl text-gold">:</span>
      <div className="countdown-box">
        <div className="text-3xl md:text-4xl font-bold text-gold">{String(seconds).padStart(2, "0")}</div>
        <div className="text-sm text-muted-foreground">Seconds</div>
      </div>
    </div>
  );
};

export default CountdownTimer;
