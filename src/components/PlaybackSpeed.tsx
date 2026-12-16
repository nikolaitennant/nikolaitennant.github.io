import { ChevronDown } from "lucide-react";

export type SpeedProps = { speed: number; onSpeed: (speed: number) => void };

export default function PlaybackSpeed({ speed, onSpeed }: SpeedProps) {
  return (
    <label className="preview-speed" title="Playback speed">
      <select aria-label="Playback speed" value={speed} onChange={event => onSpeed(Number(event.target.value))}>
        {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
      </select>
      <ChevronDown size={13} aria-hidden />
    </label>
  );
}
