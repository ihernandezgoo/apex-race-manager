import { F1_TEAMS } from "@/lib/data/teams";
import TeamCar from "./TeamCar";

export default function StartMenu({ onStart }: { onStart: () => void }) {
  const showcaseTeam = F1_TEAMS.find((team) => team.id === "ferrari") ?? F1_TEAMS[0];

  return (
    <section className="home-screen">
      <div className="home-copy">
        <p className="eyebrow"><span /> TU EQUIPO. TU LEGADO.</p>
        <h1>
          EL PRÓXIMO
          <br />
          <span>CAMPEÓN</span>
          <br />
          ERES TÚ.
        </h1>
        <p className="home-description">
          Diseña tu estrategia, forma tu escudería y lleva a tus pilotos hasta lo más alto.
        </p>
        <button type="button" className="primary-button" onClick={onStart}>
          <span>NUEVA CARRERA</span>
          <span className="button-arrow" aria-hidden="true">↗</span>
        </button>
        <div className="home-note">
          <span className="note-line" />
          <span>EMPIEZA TU HISTORIA EN EL PADDOCK</span>
        </div>
      </div>
      <div className="home-visual" aria-label="Monoplaza Ferrari de 2026">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <span className="visual-label visual-label-top">SCUDERIA FERRARI HP</span>
        <TeamCar team={showcaseTeam} hero />
        <div className="visual-caption">
          <span>01</span>
          <span>LA PARRILLA TE ESPERA</span>
          <span className="caption-dashes">— — —</span>
        </div>
      </div>
      <div className="home-bottom">
        <span>F1 <i /> F2 <i /> F3</span>
        <span>GESTIONA. COMPITE. CONQUISTA.</span>
        <span className="image-credit">IMÁGENES: F1.COM · FIA F2 · FIA F3</span>
      </div>
    </section>
  );
}
