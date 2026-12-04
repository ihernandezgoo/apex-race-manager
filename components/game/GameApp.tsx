"use client";

import { useState } from "react";
import { ALL_DRIVERS } from "@/lib/data/teams";
import type { Driver, SeriesId, Team } from "@/lib/types";
import StartMenu from "./StartMenu";
import TeamSelection from "./TeamSelection";
import TeammateSelection from "./TeammateSelection";

type Screen = "menu" | "teams" | "teammate";

function GameHeader({
  screen,
  onHome,
  onBack,
}: {
  screen: Screen;
  onHome: () => void;
  onBack: () => void;
}) {
  return (
    <header className="topbar">
      <button
        className="brand"
        type="button"
        onClick={onHome}
        aria-label="Volver al menú principal"
      >
        <span className="brand-mark">A</span>
        <span className="brand-copy">
          <strong>APEX</strong>
          <small>RACE MANAGER</small>
        </span>
      </button>
      <div className="topbar-meta">
        <span className="season-chip"><i /> TEMPORADA 2026</span>
        {screen !== "menu" && (
          <button type="button" className="back-button" onClick={onBack}>
            <span aria-hidden="true">←</span> {screen === "teammate" ? "EQUIPOS" : "MENÚ"}
          </button>
        )}
      </div>
    </header>
  );
}

export default function GameApp() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [seriesId, setSeriesId] = useState<SeriesId>("f1");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedTeammate, setSelectedTeammate] = useState<Driver | null>(null);

  const teammates = selectedTeam
    ? ALL_DRIVERS.filter((driver) => driver.teamId === selectedTeam.id)
    : [];

  function startNewCareer() {
    setSelectedTeam(null);
    setSelectedTeammate(null);
    setSeriesId("f1");
    setScreen("teams");
  }

  function chooseTeam(team: Team) {
    setSelectedTeam(team);
    setSelectedTeammate(null);
    setSeriesId(team.series);
    setScreen("teammate");
  }

  function handleBack() {
    if (screen === "teammate") {
      setSelectedTeam(null);
      setSelectedTeammate(null);
      setScreen("teams");
      return;
    }

    setScreen("menu");
  }

  return (
    <main className="game-shell">
      <div className="background-grid" aria-hidden="true" />
      <GameHeader
        screen={screen}
        onHome={() => setScreen("menu")}
        onBack={handleBack}
      />

      {screen === "menu" ? (
        <StartMenu onStart={startNewCareer} />
      ) : (
        <section className="setup-screen">
          <div className="setup-heading">
            <div className="step-track" aria-label="Progreso de configuración">
              <span className={screen === "teams" ? "step-active" : "step-complete"}>
                <b>01</b> EQUIPO
              </span>
              <i />
              <span className={screen === "teammate" ? "step-active" : ""}>
                <b>02</b> COMPAÑERO
              </span>
            </div>
            <p className="eyebrow"><span /> NUEVA CARRERA · 2026</p>
            <h1>{screen === "teams" ? "ELIGE TU EQUIPO" : "ELIGE A TU COMPAÑERO"}</h1>
            <p className="setup-description">
              {screen === "teams"
                ? "Escoge una escudería y empieza a construir tu camino hacia el campeonato."
                : `Ya formas parte de ${selectedTeam?.short ?? "tu equipo"}. Elige al piloto que estará a tu lado esta temporada.`}
            </p>
          </div>

          {screen === "teams" ? (
            <TeamSelection
              seriesId={seriesId}
              onSeriesChange={setSeriesId}
              onTeamSelect={chooseTeam}
            />
          ) : selectedTeam ? (
            <TeammateSelection
              team={selectedTeam}
              drivers={teammates}
              selectedDriver={selectedTeammate}
              onSelectDriver={setSelectedTeammate}
              onChangeTeam={() => setScreen("teams")}
            />
          ) : null}
          <footer className="setup-footer">
            <span>APEX RACE MANAGER <i /> PRETEMPORADA 2026</span>
            <span>FOTOS: FORMULA1.COM · FIAFORMULA2.COM · FIAFORMULA3.COM</span>
          </footer>
        </section>
      )}
    </main>
  );
}
