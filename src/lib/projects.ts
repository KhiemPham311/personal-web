import { getCollection } from "astro:content";

export async function getProjects() {
  const all = await getCollection("projects", ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const pad = (n: number) => String(n).padStart(2, "0");

// Extracts the 11-character YouTube ID from a link (or returns the ID as-is).
export const youtubeId = (v?: string) => v?.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? v;
