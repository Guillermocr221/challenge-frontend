export interface APIError {
  success: false;
  data: {
    name: "DUPLICATE_DNI" | "INVALID_PHONE" | "INVALID_CREDENTIALS" | "SERVER_ERROR";
    title: string;
    message: string;
  };
}
