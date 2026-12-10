import type { GameItem } from "./types";

export async function loadItems(): Promise<GameItem[]> {
  const response = await fetch("/data.json");

  if (!response.ok) {
    throw new Error(`Unable to load data: ${response.status}`);
  }

  return response.json() as Promise<GameItem[]>;
}