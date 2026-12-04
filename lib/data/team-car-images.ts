import type { Team } from "../types";

const F1_CAR_SLUGS: Record<string, string> = {
  mercedes: "mercedes",
  ferrari: "ferrari",
  mclaren: "mclaren",
  red_bull: "redbullracing",
  racing_bulls: "racingbulls",
  alpine: "alpine",
  haas: "haasf1team",
  williams: "williams",
  audi: "audi",
  aston_martin: "astonmartin",
  cadillac: "cadillac",
};

const F2_CAR_SLUGS: Record<string, string> = {
  f2_invicta: "invictaracing",
  f2_hitech: "hitech",
  f2_campos: "camposracing",
  f2_dams: "damslucasoil",
  f2_mp: "mpmotorsport",
  f2_prema: "premaracing",
  f2_rodin: "rodinmotorsport",
  f2_art: "artgrandprix",
  f2_aix: "aixracing",
  f2_var: "vanamersfoortracing",
  f2_trident: "trident",
};

const F3_CAR_SLUGS: Record<string, string> = {
  f3_campos: "camposracing",
  f3_trident: "trident",
  f3_mp: "mpmotorsport",
  f3_art: "artgrandprix",
  f3_var: "vanamersfoortracing",
  f3_rodin: "rodinmotorsport",
  f3_prema: "premaracing",
  f3_hitech: "hitech",
  f3_dams: "damslucasoil",
  f3_aix: "aixracing",
};

export function getTeamCarImageUrl(team: Team): string | undefined {
  if (team.series === "f1") {
    const slug = F1_CAR_SLUGS[team.id];
    if (!slug) return undefined;

    return `https://media.formula1.com/image/upload/c_lfill,h_224/q_auto/d_common:f1:2026:fallback:car:2026fallbackcarright.webp/v1740000001/common/f1/2026/${slug}/2026${slug}carright.webp`;
  }

  const slugs = team.series === "f2" ? F2_CAR_SLUGS : F3_CAR_SLUGS;
  const slug = slugs[team.id];
  if (!slug) return undefined;

  return `https://res.cloudinary.com/prod-f2f3/c_lfill,h_208/q_auto/d_common:${team.series}:2026:fallback:car:2026fallbackcarleft.webp/v1770000000/common/${team.series}/2026/${slug}/2026${slug}carleft.webp`;
}
