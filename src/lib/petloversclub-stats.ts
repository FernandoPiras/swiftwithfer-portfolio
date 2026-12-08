/** Live public counters from petloversclub.it — social proof on the portfolio. */

export type PetLoversClubPublicStats = {
  users_count: number;
  pets_count: number;
};

export const PETLOVERSCLUB_PUBLIC_STATS_URL =
  "https://petloversclub.it/api/public-stats";

/** Hard visibility rule: show nothing until at least one counter exceeds 30. */
export const PETLOVERSCLUB_STATS_THRESHOLD = 30;

export function formatPetLoversClubSocialProof(
  stats: PetLoversClubPublicStats,
): string | null {
  const pets = Number(stats.pets_count);
  const users = Number(stats.users_count);
  if (!Number.isFinite(pets) || !Number.isFinite(users)) return null;

  if (pets > PETLOVERSCLUB_STATS_THRESHOLD) {
    return `🐾 Già oltre ${Math.floor(pets)} animali protetti`;
  }
  if (users > PETLOVERSCLUB_STATS_THRESHOLD) {
    return `🐾 Già oltre ${Math.floor(users)} iscritti`;
  }
  return null;
}

export async function fetchPetLoversClubPublicStats(): Promise<PetLoversClubPublicStats | null> {
  try {
    const res = await fetch(PETLOVERSCLUB_PUBLIC_STATS_URL, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as Partial<PetLoversClubPublicStats>;
    const users = Number(json.users_count);
    const pets = Number(json.pets_count);
    if (!Number.isFinite(users) || !Number.isFinite(pets)) return null;
    return { users_count: users, pets_count: pets };
  } catch {
    return null;
  }
}

export async function getPetLoversClubSocialProofLabel(): Promise<string | null> {
  const stats = await fetchPetLoversClubPublicStats();
  if (!stats) return null;
  return formatPetLoversClubSocialProof(stats);
}
