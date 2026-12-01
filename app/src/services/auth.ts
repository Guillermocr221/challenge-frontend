import type { User } from "@/types/domain";
import type { LoginForm } from "@/utils/validation";
import { createApiError } from "@/utils/apiError";

export interface Session {
  token: string;
  user: User;
}

/**
 * Login y registro no tienen API en el reto, así que se simulan en memoria.
 * Credenciales de prueba: usuario@kambista.com / Kambista123
 */
const MOCK_USER: User = {
  id: "usr_001",
  email: "usuario@kambista.com",
  firstName: "Usuario Persona",
  lastName: "Kambista Prueba",
  documentType: "DNI",
  documentNumber: "71111111",
  phone: "900111222",
  birthDate: "1999-01-01",
};

const MOCK_PASSWORD = "Kambista123";

const NETWORK_DELAY_MS = 800;

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

const INVALID_CREDENTIALS = createApiError(
  "INVALID_CREDENTIALS",
  "¡Vaya!",
  "El correo electrónico o la contraseña son incorrectos.",
);

/**
 * Simula POST /auth/login.
 * Rechaza con un APIError para que la UI trate igual el mock y el API real.
 */
export async function login({ email, password }: LoginForm): Promise<Session> {
  await delay(NETWORK_DELAY_MS);

  const matchesUser =
    email.trim().toLowerCase() === MOCK_USER.email && password === MOCK_PASSWORD;

  if (!matchesUser) throw INVALID_CREDENTIALS;

  return { token: `mock-token-${Date.now()}`, user: MOCK_USER };
}

/** Simula POST /auth/logout. */
export async function logout(): Promise<void> {
  await delay(200);
}
