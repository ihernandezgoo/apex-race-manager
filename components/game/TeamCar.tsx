import Image from "next/image";
import { useState } from "react";
import { getTeamCarImageUrl } from "@/lib/data/team-car-images";
import type { Team } from "@/lib/types";

function CarSilhouette({ team }: { team: Team }) {
  return (
    <svg
      className="car-silhouette"
      viewBox="0 0 520 190"
      role="img"
      aria-label={`Ilustración de un monoplaza de ${team.short}`}
      style={{ color: team.color }}
    >
      <ellipse cx="273" cy="158" rx="206" ry="15" fill="#050607" opacity=".8" />
      <path
        d="M66 125h68l31-22 52-9 37-29h63l41 29 66 9 44 22h23v13h-54l-14-12H117l-17 12H66z"
        fill="currentColor"
      />
      <path
        d="M221 94l28-29h57l35 29-20 8h-79z"
        fill="#11151a"
        stroke="currentColor"
        strokeWidth="5"
      />
      <path d="M175 103l78-4-31 16h-71zM340 99l53 12 27 9h-57z" fill="#f3f4f6" opacity=".84" />
      <path d="M116 132h302l-12 9H128z" fill="#e5e7eb" opacity=".7" />
      <path d="M61 118h44v8H61zM432 113h41v8h-41z" fill="#e5e7eb" />
      <circle cx="168" cy="139" r="28" fill="#111318" />
      <circle cx="168" cy="139" r="13" fill="#80858c" />
      <circle cx="383" cy="139" r="28" fill="#111318" />
      <circle cx="383" cy="139" r="13" fill="#80858c" />
      <path d="M214 111l77-8 71 8-20 8h-106z" fill="#080a0c" opacity=".75" />
    </svg>
  );
}

export default function TeamCar({ team, hero = false }: { team: Team; hero?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const photoUrl = getTeamCarImageUrl(team);

  return (
    <div className={`team-car${hero ? " team-car-hero" : ""}`}>
      <div className="car-glow" style={{ backgroundColor: team.color }} />
      {photoUrl && !imageFailed ? (
        <Image
          src={photoUrl}
          alt={`Monoplaza de ${team.short}, temporada 2026`}
          fill
          sizes={hero ? "(max-width: 760px) 100vw, 65vw" : "(max-width: 760px) 100vw, 40vw"}
          unoptimized
          loading={hero ? "eager" : "lazy"}
          className="team-car-photo"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <CarSilhouette team={team} />
      )}
    </div>
  );
}
