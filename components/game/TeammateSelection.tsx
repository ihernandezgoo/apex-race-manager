import type { Driver, Team } from "@/lib/types";
import TeamCar from "./TeamCar";

function driverRating(driver: Driver) {
  return Math.round((driver.pace + driver.racecraft + driver.consistency) / 3);
}

function DriverCard({
  driver,
  selected,
  onSelect,
}: {
  driver: Driver;
  selected: boolean;
  onSelect: () => void;
}) {
  const rating = driverRating(driver);

  return (
    <button
      type="button"
      className={`driver-card${selected ? " is-selected" : ""}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="driver-number">{String(driver.number).padStart(2, "0")}</span>
      <span className="driver-card-main">
        <span className="driver-nationality">{driver.nat} · {driver.age} AÑOS</span>
        <span className="driver-name">{driver.first} <strong>{driver.last}</strong></span>
        <span className="driver-code">{driver.code}</span>
      </span>
      <span className="driver-rating">
        <strong>{rating}</strong>
        <span>VAL</span>
      </span>
      <span className="driver-select-label">
        {selected ? "COMPAÑERO ELEGIDO" : "ELEGIR"}
      </span>
    </button>
  );
}

export default function TeammateSelection({
  team,
  drivers,
  selectedDriver,
  onSelectDriver,
  onChangeTeam,
}: {
  team: Team;
  drivers: Driver[];
  selectedDriver: Driver | null;
  onSelectDriver: (driver: Driver) => void;
  onChangeTeam: () => void;
}) {
  return (
    <div className="teammate-layout">
      <article className="chosen-team-card" style={{ borderColor: `${team.color}55` }}>
        <div className="chosen-team-top">
          <span className="eyebrow"><span /> EQUIPO SELECCIONADO</span>
          <span className="chosen-series">{team.series.toUpperCase()} · 2026</span>
        </div>
        <h2>{team.name}</h2>
        <TeamCar team={team} hero />
        <div className="chosen-team-bottom">
          <span style={{ color: team.color }}>{team.short}</span>
          <span>{team.country}</span>
          <button type="button" onClick={onChangeTeam}>CAMBIAR EQUIPO ↗</button>
        </div>
      </article>
      <div className="driver-selection">
        <div className="driver-selection-heading">
          <div>
            <span className="section-kicker">PILOTOS DISPONIBLES</span>
            <h2>¿Quién será tu compañero?</h2>
          </div>
          <span className="driver-count">{drivers.length} PILOTOS</span>
        </div>
        <div className="driver-list">
          {drivers.map((driver) => (
            <DriverCard
              key={driver.id}
              driver={driver}
              selected={selectedDriver?.id === driver.id}
              onSelect={() => onSelectDriver(driver)}
            />
          ))}
        </div>
        {selectedDriver ? (
          <div className="selection-confirmation" role="status">
            <span className="confirmation-check">✓</span>
            <span>
              <small>COMPAÑERO SELECCIONADO</small>
              <strong>{selectedDriver.first} {selectedDriver.last}</strong>
            </span>
            <span className="confirmation-lock">LISTO</span>
          </div>
        ) : (
          <p className="driver-hint">Selecciona un piloto para cerrar tu alineación.</p>
        )}
      </div>
    </div>
  );
}
