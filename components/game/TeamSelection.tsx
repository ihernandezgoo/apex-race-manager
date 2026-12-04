import {
  F1_TEAMS,
  F2_TEAMS,
  F3_TEAMS,
  SERIES_NAMES,
} from "@/lib/data/teams";
import type { SeriesId, Team } from "@/lib/types";
import TeamCar from "./TeamCar";

const SERIES = [
  { id: "f1", teams: F1_TEAMS },
  { id: "f2", teams: F2_TEAMS },
  { id: "f3", teams: F3_TEAMS },
] as const;

function teamRating(team: Team) {
  return Math.round((team.car.aero + team.car.chassis + team.car.reliability) / 3);
}

export default function TeamSelection({
  seriesId,
  onSeriesChange,
  onTeamSelect,
}: {
  seriesId: SeriesId;
  onSeriesChange: (series: SeriesId) => void;
  onTeamSelect: (team: Team) => void;
}) {
  const currentSeries = SERIES.find((series) => series.id === seriesId) ?? SERIES[0];

  return (
    <>
      <div className="series-tabs" role="tablist" aria-label="Categoría">
        {SERIES.map((series) => (
          <button
            key={series.id}
            type="button"
            role="tab"
            aria-selected={seriesId === series.id}
            className={seriesId === series.id ? "series-tab is-active" : "series-tab"}
            onClick={() => onSeriesChange(series.id)}
          >
            <span>{series.id.toUpperCase()}</span>
            {SERIES_NAMES[series.id]}
          </button>
        ))}
      </div>
      <div className="team-section-heading">
        <span>{SERIES_NAMES[seriesId].toUpperCase()} · {currentSeries.teams.length} ESCUDERÍAS</span>
        <span>SELECCIONA UNA</span>
      </div>
      <div className="team-grid">
        {currentSeries.teams.map((team, index) => {
          const rating = teamRating(team);
          return (
            <button
              type="button"
              className="team-card"
              key={team.id}
              onClick={() => onTeamSelect(team)}
              style={{ borderTopColor: team.color }}
            >
              <div className="team-card-top">
                <span className="team-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="team-short" style={{ color: team.color }}>{team.short}</span>
                <span className="team-card-arrow" aria-hidden="true">↗</span>
              </div>
              <TeamCar team={team} />
              <div className="team-card-details">
                <div>
                  <h2>{team.name}</h2>
                  <span className="team-country">{team.country} · {seriesId.toUpperCase()}</span>
                </div>
                <span className="team-rating">
                  <strong>{rating}</strong>
                  <small>VAL</small>
                </span>
              </div>
              <div className="team-stats" aria-label={`Valoración del coche: ${rating} de 100`}>
                <span>AERO <i><b style={{ width: `${team.car.aero}%`, backgroundColor: team.color }} /></i></span>
                <span>CHASIS <i><b style={{ width: `${team.car.chassis}%`, backgroundColor: team.color }} /></i></span>
                <span>FIAB. <i><b style={{ width: `${team.car.reliability}%`, backgroundColor: team.color }} /></i></span>
              </div>
            </button>
          );
        })}
      </div>
      <p className="screen-footnote">
        Fotografías oficiales de los monoplazas de F1, F2 y F3. La categoría se puede cambiar en cualquier momento.
      </p>
    </>
  );
}
