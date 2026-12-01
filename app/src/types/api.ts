export interface APIError {
  success: false;
  data: {
    // El reto lista estos nombres como ejemplos; se amplían según el servicio.
    name: "DUPLICATE_DNI" | "INVALID_PHONE" | "INVALID_CREDENTIALS" | "SERVER_ERROR";
    title: string;
    message: string;
  };
}
