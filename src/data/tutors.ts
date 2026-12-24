import type { RegionCode } from "@/data/regions";

export interface TutorProfile {
  id: string;
  name: string;
  role: string;
  subjects: string;
  bio: string;
  image?: string;
}

/**
 * Region-specific tutor profiles for the "Meet your tutors" block.
 * Leave arrays empty until real tutor profiles are supplied; UI stays hidden when empty.
 */
export const tutorsByRegion: Record<RegionCode, TutorProfile[]> = {
  au: [],
  us: [],
  ca: [],
  nz: [],
  in: [],
};
