import fs from "node:fs/promises";
import path from "node:path";

export interface RegistryItemSummary {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
}

export interface RegistryCatalog {
  $schema?: string;
  name: string;
  homepage?: string;
  items: RegistryItemSummary[];
}

export async function readRegistryCatalog(): Promise<RegistryCatalog | null> {
  const filePath = path.join(process.cwd(), "public", "r", "registry.json");
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as RegistryCatalog;
  } catch {
    return null;
  }
}
