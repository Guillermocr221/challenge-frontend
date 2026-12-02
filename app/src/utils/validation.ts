import { boolean, mixed, object, string, type InferType, type ObjectSchema } from "yup";
import { accountTypes, documentTypes, type AccountType, type DocumentType, type User } from "@/types/domain";
import type { Currency } from "@/types/exchange";

const email = string()
  .trim()
  .email("Ingresa un correo electrónico válido.")
  .required("Ingresa tu correo electrónico.");

const namePattern = /^\p{L}[\p{L}\p{M}]*(?: +\p{L}[\p{L}\p{M}]*)*$/u;
const name = string().trim().matches(namePattern, {
  message: "Usa solo letras y espacios.",
  excludeEmptyString: true,
});

export const loginSchema = object({
  email,
  password: string()
    .required("Ingresa tu contraseña.")
    .matches(/\S/, { message: "Ingresa tu contraseña.", excludeEmptyString: true }),
});

const documentNumber = string()
  .trim()
  .required("Ingresa el número de documento.")
  .when("documentType", ([documentType], schema) => {
    switch (documentType) {
      case "DNI":
        return schema.matches(/^\d{8}$/, { message: "El DNI debe tener 8 dígitos.", excludeEmptyString: true });
      case "CE":
        return schema.matches(/^\d{9}$/, { message: "El CE debe tener 9 dígitos.", excludeEmptyString: true });
      case "PASAPORTE":
        return schema.test({
          name: "passport-length",
          message: "El pasaporte debe tener de 8 a 15 caracteres.",
          test: (value) => !value || (value.length >= 8 && value.length <= 15),
        });
      default:
        return schema;
    }
  });

function isAdult(date: Date) {
  const today = new Date();
  const monthDifference = today.getMonth() - date.getUTCMonth();
  const birthdayPending =
    monthDifference < 0 || (monthDifference === 0 && today.getDate() < date.getUTCDate());
  const age = today.getFullYear() - date.getUTCFullYear() - Number(birthdayPending);
  return age >= 18;
}

// Use a date-only value (YYYY-MM-DD) to avoid shifting birthdays across time zones.
const birthDate = string()
  .trim()
  .required("Ingresa tu fecha de nacimiento.")
  .test("adult-birth-date", function (value) {
    if (!value) return true;

    const date = new Date(`${value}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
      return this.createError({ message: "Ingresa una fecha de nacimiento válida." });
    }

    return isAdult(date) || this.createError({ message: "Debes tener al menos 18 años." });
  });

export const personalDataSchema = object({
  email,
  firstName: name.required("Ingresa tus nombres."),
  lastName: name.required("Ingresa tus apellidos."),
  documentType: mixed<DocumentType>()
    .oneOf(documentTypes, "Selecciona un tipo de documento válido.")
    .required("Selecciona el tipo de documento."),
  documentNumber,
  phone: string()
    .trim()
    .required("Ingresa tu número de celular.")
    .matches(/^\d{9}$/, { message: "El celular debe tener 9 dígitos.", excludeEmptyString: true }),
  birthDate,
}) satisfies ObjectSchema<Omit<User, "id">>;

export type LoginForm = InferType<typeof loginSchema>;
export type PersonalDataForm = InferType<typeof personalDataSchema>;

// La pantalla "Completa tus datos" pide el nombre en un solo campo y la fecha
// como DD/MM/AAAA, por eso tiene su propio esquema.
const birthDateDdMmYyyy = string()
  .trim()
  .required("Ingresa tu fecha de nacimiento.")
  .test("adult-birth-date", function (value) {
    if (!value) return true;

    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) {
      return this.createError({ message: "Usa el formato DD/MM/AAAA." });
    }

    const [, day, month, year] = match;
    const date = new Date(`${year}-${month}-${day}T00:00:00Z`);
    const isRealDate =
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === `${year}-${month}-${day}`;

    if (!isRealDate) {
      return this.createError({ message: "Ingresa una fecha de nacimiento válida." });
    }

    return isAdult(date) || this.createError({ message: "Debes tener al menos 18 años." });
  });

export const personalDataFormSchema = object({
  fullName: name.required("Ingresa tus nombres y apellidos."),
  documentType: mixed<DocumentType>()
    .oneOf(documentTypes, "Selecciona un tipo de documento válido.")
    .required("Selecciona el tipo de documento."),
  documentNumber,
  phone: string()
    .trim()
    .required("Ingresa tu número de celular.")
    .matches(/^\d{9}$/, { message: "El celular debe tener 9 dígitos.", excludeEmptyString: true }),
  birthDate: birthDateDdMmYyyy,
  previousExchange: string().trim().default(""),
  acceptTerms: boolean()
    .oneOf([true], "Debes aceptar los términos y condiciones.")
    .required(),
  acceptPrivacy: boolean()
    .oneOf([true], "Debes aceptar la política de tratamiento de datos.")
    .required(),
});

export type PersonalDataFormValues = InferType<typeof personalDataFormSchema>;

// Cuentas bancarias: se exige que el número sea solo dígitos.
export const bankAccountSchema = object({
  type: mixed<AccountType>()
    .oneOf(accountTypes, "Selecciona un tipo de cuenta válido.")
    .required("Selecciona el tipo de cuenta."),
  bankId: string().required("Selecciona la entidad financiera."),
  currency: mixed<Currency>()
    .oneOf(["PEN", "USD"], "Selecciona una moneda válida.")
    .required("Selecciona la moneda."),
  accountNumber: string()
    .trim()
    .required("Ingresa el número de cuenta.")
    .matches(/^\d+$/, {
      message: "El número de cuenta solo admite dígitos.",
      excludeEmptyString: true,
    })
    .min(10, "El número de cuenta debe tener al menos 10 dígitos.")
    .max(20, "El número de cuenta no puede superar los 20 dígitos."),
  alias: name.required("Ponle un nombre a tu cuenta."),
  isMine: boolean().oneOf([true], "Debes declarar que la cuenta es tuya.").required(),
});

export type BankAccountFormValues = InferType<typeof bankAccountSchema>;
