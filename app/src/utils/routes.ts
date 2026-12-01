import type { Href } from "expo-router";

/**
 * (tabs)/index se sirve en "/", pero el typegen de expo-router no emite "/"
 * en su unión de rutas (solo "/index" y "/(tabs)/index", que no resuelven).
 */
export const HOME_ROUTE = "/" as Href;
