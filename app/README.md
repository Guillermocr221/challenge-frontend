# Prueba Técnica App - React Native

Desarrollar una aplicación móvil de cambio de divisas con autenticación, siguiendo los diseños proporcionados en este [Figma](https://www.figma.com/design/0r7lOY04Vv3Ht9UJItO7yX/Prueba?node-id=0-1&node-type=canvas&t=xY3A9Vp4Xe4zmQCW-0).

> Las APIs, mocks, manejo de errores, instrucciones de entrega y criterios de evaluación se encuentran en el [README principal](../README.md).

> **Cómo ejecutar el proyecto:** [Puesta en marcha](#-puesta-en-marcha) · [Generación del APK](#-generación-del-apk)

## 🔧 Stack tecnológico

| Categoría   | Tecnologías                      |
|-------------|----------------------------------|
| Core        | Expo · React Native · TypeScript |
| Navegación  | Expo Router                      |
| Estilos     | NativeWind                       |
| Estado      | Zustand                          |
| API         | Axios                            |
| Formularios | React Hook Form · Yup            |

## 📋 Requerimientos funcionales

### 🔐 Módulo de Autenticación

- **Login**
  - Formulario para el inicio de sesión de los usuarios.
  - Validación de campos en tiempo real.

### 📝 Módulo de Onboarding

- **Datos personales**
  - Formulario para completar los datos personales del usuario.
  - Validación de campos en tiempo real.
  - Manejo de errores específicos (ej: DNI duplicado).
- **Registro exitoso**
  - Vista para indicar que todos los datos son correctos.

### 💱 Módulo de Transacciones

- **Pantalla principal**
  - Calculadora PEN ↔ USD.
  - Consumo de API para obtener datos de tipo de cambio.
  - Consumo de API para calcular una operación.
  - Manejo de tasas de cambio dinámicas.
  - Cálculos en tiempo real.
- **Crear una operación**
  - Seleccionar los bancos y el origen de fondos de acuerdo a los mocks.
- **Datos de transferencia**
  - Datos de la cuenta bancaria de Kambista.
- **Adjuntar voucher de depósito**
  - Formulario para adjuntar voucher bancario del depósito efectuado.
- **Transacción creada**
  - Resumen de la operación creada.

### 🏦 Módulo de Cuentas bancarias

- **Agregar cuenta**
  - Formulario para agregar cuenta bancaria con:
    - Selector de banco (usar mock proporcionado)
    - Tipo de cuenta (ahorro/corriente)
    - Número de cuenta (validación: solo dígitos)
  - Validación de campos en tiempo real.

### 🟰 Navegación

Implementar un **Bottom Bar** para cambiar entre los módulos principales.

## ⚙️ Requisitos técnicos

- **Configuración**
  - Estilos con NativeWind.
  - Tipado estricto con TypeScript.
  - Consumo de API con cliente HTTP y manejo de datos.
  - Gestión del estado global.
- **Componentes y vistas**
  - Reutilización de componentes de UI.
  - Props bien tipadas.
  - Navegación fluida entre pantallas.
- **Gestión de estado**
  - Manejo de estado global para los datos de una transacción y las tasas de cambio.

## 📦 APK

Generar y adjuntar un archivo APK usando EAS Build.

## 💡 Bonus (opcional)

- Tests unitarios con [Jest](https://jestjs.io/) y [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)

---

# 🚀 Puesta en marcha

## Requisitos previos

| Requisito | Versión | Nota |
|-----------|---------|------|
| [Node.js](https://nodejs.org) | `^22.13.0` o `^24.3.0` (o superior) | Lo exige `expo@58`; con versiones anteriores la instalación falla |
| npm | 10 o superior | Viene con Node |
| [Git](https://git-scm.com) | — | — |
| [Expo Go](https://expo.dev/go) | SDK 58 | App para probar en un teléfono real (Android o iOS) |

Para usar un emulador en lugar de un teléfono: Android Studio (Android) o Xcode (iOS, solo en macOS). No es obligatorio.

## Instalación

```bash
git clone https://github.com/Guillermocr221/challenge-frontend.git
cd challenge-frontend/app
npm install
```

No hace falta ningún archivo `.env`. La URL de la API de Kambista está en `src/services/apiClient.ts`, y los servicios de login y registro son mocks en memoria.

## Ejecución

```bash
npm start
```

Metro imprime un código QR:

- **Android** — escanearlo desde la app Expo Go.
- **iOS** — escanearlo con la cámara del sistema y abrir el enlace.
- **Emulador** — pulsar `a` (Android) o `i` (iOS) en la terminal.

Atajos equivalentes: `npm run android`, `npm run ios`, `npm run web`.

> La app no usa módulos nativos fuera de los que Expo Go ya incluye, así que **no se necesita un development build** para probarla.

## Datos de prueba

El login está mockeado, de modo que solo estas credenciales entran:

| Campo | Valor |
|-------|-------|
| Correo | `usuario@kambista.com` |
| Contraseña | `Kambista123` |

Para provocar los errores de API, en el formulario de registro:

| Campo | Valor | Error |
|-------|-------|-------|
| Número de documento | `12345678` | `DUPLICATE_DNI` |
| Celular | `999999999` | `INVALID_PHONE` |

Cupones válidos en la calculadora (simulados): `MICASA21` y `KAMBISTA10`. Cualquier otro código se rechaza.

## Scripts

| Script | Qué hace |
|--------|----------|
| `npm start` | Levanta Metro con el selector de plataforma |
| `npm run android` | Levanta Metro y abre la app en Android |
| `npm run ios` | Levanta Metro y abre la app en iOS |
| `npm run web` | Levanta la app en el navegador |
| `npm run typecheck` | `tsc --noEmit` sobre todo el proyecto |

---

# 📦 Generación del APK

El APK se construye con [EAS Build](https://docs.expo.dev/build/introduction/), en la nube, sin necesidad de tener instalados Android Studio ni el JDK.

## Requisitos

1. Una [cuenta de Expo](https://expo.dev/signup) (gratuita).
2. EAS CLI:

   ```bash
   npm install -g eas-cli
   ```

   O usarlo sin instalar nada con `npx eas-cli@latest` en lugar de `eas`.

## Pasos

```bash
cd app
eas login
eas build --platform android --profile preview
```

El perfil `preview` está definido en `eas.json` con `buildType: "apk"`, que es el que produce un APK instalable. El perfil `production` genera un **AAB** para Google Play, que no se puede instalar directamente en un teléfono.

La primera ejecución pregunta dos cosas:

- El **application id** de Android (`android.package`), si aún no está en `app.json`. EAS lo guarda ahí.
- Si quiere generar un **keystore** nuevo para firmar la app. Responder que sí; EAS lo administra y lo reutiliza en los builds siguientes.

La versión del build sale de `app.json` (`expo.version`), porque `eas.json` declara `appVersionSource: "local"`.

Al terminar, EAS imprime la URL de descarga del APK. También queda en [expo.dev](https://expo.dev) → el proyecto → **Builds**.

## Instalar el APK en un teléfono

- **Desde el teléfono** — abrir la URL de descarga en el navegador, descargar el archivo y abrirlo. Android pedirá permiso para *instalar apps de origen desconocido*.
- **Por cable** — con el teléfono en modo depuración:

  ```bash
  adb install ruta/al/archivo.apk
  ```

## Build local (opcional)

Si la cola de EAS está lenta, el mismo APK se puede construir en la máquina:

```bash
eas build --platform android --profile preview --local
```

Requiere JDK 17 y el Android SDK, y en Windows hay que ejecutarlo dentro de WSL2.
