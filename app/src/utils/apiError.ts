import type { APIError } from "@/types/api";

type APIErrorName = APIError["data"]["name"];

/** Construye una respuesta de error con el contrato del reto. */
export function createApiError(
  name: APIErrorName,
  title: string,
  message: string,
): APIError {
  return { success: false, data: { name, title, message } };
}

/** Type guard: distingue un APIError de cualquier otro throw (red, bug, etc.). */
export function isApiError(error: unknown): error is APIError {
  if (typeof error !== "object" || error === null) return false;
  const candidate = error as Partial<APIError>;
  return (
    candidate.success === false &&
    typeof candidate.data === "object" &&
    candidate.data !== null &&
    typeof candidate.data.name === "string" &&
    typeof candidate.data.title === "string" &&
    typeof candidate.data.message === "string"
  );
}

export const GENERIC_API_ERROR = createApiError(
  "SERVER_ERROR",
  "¡Vaya!",
  "Ocurrió un error inesperado. Inténtalo nuevamente en unos minutos.",
);

/** Normaliza cualquier excepción a un APIError mostrable en la UI. */
export function toApiError(error: unknown): APIError {
  return isApiError(error) ? error : GENERIC_API_ERROR;
}
