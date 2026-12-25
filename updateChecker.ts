const VERSION_URL = "https://zabiullahjm-star.github.io/price-site/version.json";

export async function getLatestAppVersion(): Promise<string> {
  const response = await fetch(`${VERSION_URL}?t=${Date.now()}`);
  if (!response.ok) {
    throw new Error(`Version check failed with HTTP ${response.status}`);
  }

  const data: unknown = await response.json();
  if (
    typeof data !== "object" ||
    data === null ||
    !("latestVersion" in data) ||
    typeof data.latestVersion !== "string"
  ) {
    throw new Error("Invalid version metadata");
  }

  return data.latestVersion;
}

export function isNewerVersion(latestVersion: string, currentVersion: string): boolean {
  const validVersion = /^\d+(?:\.\d+)*$/;
  if (!validVersion.test(latestVersion) || !validVersion.test(currentVersion)) {
    throw new Error("Invalid app version in update metadata");
  }

  const latestParts = latestVersion.split(".").map(Number);
  const currentParts = currentVersion.split(".").map(Number);
  const partCount = Math.max(latestParts.length, currentParts.length);

  for (let index = 0; index < partCount; index += 1) {
    const latestPart = latestParts[index] ?? 0;
    const currentPart = currentParts[index] ?? 0;
    if (latestPart !== currentPart) {
      return latestPart > currentPart;
    }
  }

  return false;
}
