import {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_900Black,
  useFonts,
} from "@expo-google-fonts/montserrat";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { useSessionStore } from "@/store/session";
import { HOME_ROUTE } from "@/utils/routes";
import "../../global.css";

SplashScreen.preventAutoHideAsync();

/** Rutas accesibles sin sesión iniciada. */
const PUBLIC_ROUTES = ["login", "completa-tus-datos", "registro-exitoso"];

function useSessionGuard(ready: boolean) {
  const token = useSessionStore((state) => state.token);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;

    const isPublicRoute = PUBLIC_ROUTES.includes(segments[0] ?? "");

    if (!token && !isPublicRoute) {
      router.replace("/login");
    } else if (token && segments[0] === "login") {
      router.replace(HOME_ROUTE);
    }
  }, [ready, token, segments, router]);
}

export default function RootLayout() {
  const [loaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Montserrat_900Black,
  });

  useSessionGuard(loaded);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}