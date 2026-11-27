// Keep large astronomical quantities exact instead of rounding with floating-point numbers.
export const totalPlanets = (galaxies: string, planetsPerGalaxy: string): bigint =>
  BigInt(galaxies) * BigInt(planetsPerGalaxy)
