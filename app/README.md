# Prueba Técnica App - React Native

Desarrollar una aplicación móvil de cambio de divisas con autenticación, siguiendo los diseños proporcionados en este [Figma](https://www.figma.com/design/0r7lOY04Vv3Ht9UJItO7yX/Prueba?node-id=0-1&node-type=canvas&t=xY3A9Vp4Xe4zmQCW-0).

> Las APIs, mocks, manejo de errores, instrucciones de entrega y criterios de evaluación se encuentran en el [README principal](../README.md).

> **Atajos:** [Puesta en marcha](#-puesta-en-marcha) · [Decisiones técnicas](#-decisiones-técnicas) · [Estructura del proyecto](#-estructura-del-proyecto) · [Descargar el APK](#-descarga-y-generación-del-apk)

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

# 🧭 Decisiones técnicas

## El stack, y por qué

| Decisión | Por qué |
|----------|---------|
| **Expo Router** | Rutas por archivo. Los grupos `(tabs)` y `(operacion)` separan el bottom bar del flujo de la operación sin montar navegadores a mano, y `typedRoutes` hace que un `router.push` a una ruta que no existe falle en compilación. |
| **NativeWind** | Los colores, tipografías, tamaños y radios del Figma viven en `tailwind.config.js` como tokens (`secondary`, `b2-app`, `rounded-card`, `gray-25`). Ninguna pantalla repite un hex, y un cambio de diseño se hace en un archivo. |
| **Zustand** | Cuatro stores pequeños con `create` plano: `session`, `exchange`, `transaction` y `accounts`.  |
| **React Hook Form + Yup** | `mode: "onChange"` es lo que da la validación en tiempo real. Los esquemas de Yup concentran las reglas (DNI 8 dígitos, CE 9, pasaporte 8–15, mayoría de edad, cuenta solo dígitos) fuera de los componentes, y `InferType` deriva de ellos los tipos del formulario: una sola fuente de verdad. |
| **Axios** | Un único cliente en `services/apiClient.ts` con `baseURL` y `timeout`. Las pantallas no conocen URLs. |
| **TypeScript estricto + alias `@/*`** | `strict: true` y rutas absolutas en lugar de `../../..`. Props de componentes siempre tipadas. |
| **Variantes en `Text`** | `<Text variant="b2-app/bold">` en vez de repetir `font-montserrat-bold text-b2-app` en cada pantalla. El `className` que recibe se concatena al final, así que una variante se puede sobrescribir cuando hace falta. |

## La calculadora en tiempo real

Cada tecla dispararía una petición a `/calculates`, y las respuestas pueden llegar desordenadas: la del monto viejo después de la del nuevo, dejando en pantalla un número que no corresponde a lo escrito.

La solución son dos piezas en `(tabs)/index.tsx`: un **debounce de 400 ms**, que agrupa la ráfaga de teclas en una sola petición, y un **`AbortController`** que cancela la anterior cuando el monto vuelve a cambiar. Al desmontar se aborta también, para no escribir estado en un componente que ya no está.

## Un solo contrato de error para el mock y para el API

El reto define `APIError` y no entrega endpoints de login ni de registro. En lugar de inventar un formato distinto para los mocks, `utils/apiError.ts` expone `createApiError`, `isApiError` (como type guard) y `toApiError`, y **los mocks rechazan con la misma forma que el API real**.

La consecuencia práctica: la UI tiene un solo camino de error. `ErrorSheet` muestra igual un `DUPLICATE_DNI` del mock que un fallo de red de Axios, y si mañana login tuviera endpoint de verdad, no habría que tocar ninguna pantalla.

Los mocks viven en `services/` con la firma que tendría el servicio real —asíncronos, con 800 ms de latencia simulada— precisamente para que sustituirlos sea cambiar el cuerpo de la función.

## Estado en memoria, a propósito

No hay `AsyncStorage`: al recargar la app se vuelve al login. El reto pide estado global para la transacción y las tasas, no persistencia.

Es el primer pendiente conocido, forma de resolver: `persist` de Zustand sobre `session` y `accounts`.

## Alcance de las pantallas

El bottom bar muestra cinco tabs porque así está en el Figma, pero el reto solo entrega diseño para **Inicio** y **Cuentas**. *Historial*, *Koinks* y *Perfil* quedan como placeholders.

El cupón de la calculadora tampoco tiene API. Está simulado y aislado en `mocks/coupons.ts` —`MICASA21` y `KAMBISTA10` suman un delta a la tasa, y el monto destino se recalcula con la misma regla que usa el API— para que quede claro de un vistazo qué parte es simulación.

---

# 📁 Estructura del proyecto

```
src/
├── app/                        Rutas (Expo Router: un archivo = una pantalla)
│   ├── _layout.tsx             Fuentes, splash y guard de sesión
│   ├── login.tsx
│   ├── completa-tus-datos.tsx  Registro de datos personales
│   ├── registro-exitoso.tsx
│   ├── agregar-cuenta.tsx      Compartida por el tab Cuentas y por el flujo
│   ├── (tabs)/                 Bottom bar: Inicio, Cuentas, Historial, Koinks, Perfil
│   └── (operacion)/            Flujo de la operación, en cuatro pasos
├── components/
│   ├── ui/                     Reutilizables: Button, Input, Text, Picker, Card…
│   └── accounts/               Formulario y hoja de "agregar cuenta"
├── services/                   apiClient (Axios) + exchange, auth y transactions
├── store/                      Zustand: session, exchange, transaction, accounts
├── mocks/                      Bancos, orígenes de fondos, cuentas de Kambista, cupones
├── types/                      api, domain y exchange
└── utils/                      validation (Yup), apiError, format y routes
```

La división es por capas, no por features: con cuatro módulos y pantallas que comparten componentes y stores, agrupar por feature habría dejado carpetas de un archivo y un `shared/` donde acabaría casi todo.

---

# 📦 Descarga y generación del APK

## Descarga directa

[**Descargar el APK**](https://github.com/Guillermocr221/challenge-frontend/releases/latest) — Release de GitHub. Requiere Android 7.0 o superior.

Enlace alternativo, directo al artefacto del build: [APK en EAS](https://expo.dev/artifacts/eas/Qe6NoJiLJQT4c7O9fFPrPzqcRkrWrEX5lf833oaMRLU.apk)

Al instalarlo, Android pedirá permiso para *instalar apps de origen desconocido*.

## Reconstruirlo desde cero

El APK se construye con [EAS Build](https://docs.expo.dev/build/introduction/), en la nube, sin necesidad de tener instalados Android Studio ni el JDK.

### Requisitos

1. Una [cuenta de Expo](https://expo.dev/signup) (gratuita).
2. EAS CLI:

   ```bash
   npm install -g eas-cli
   ```

   O usarlo sin instalar nada con `npx eas-cli@latest` en lugar de `eas`.

### Pasos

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

### Instalar el APK en un teléfono

- **Desde el teléfono** — abrir la URL de descarga en el navegador, descargar el archivo y abrirlo. Android pedirá permiso para *instalar apps de origen desconocido*.
- **Por cable** — con el teléfono en modo depuración:

  ```bash
  adb install ruta/al/archivo.apk
  ```

### Build local (opcional)

Si la cola de EAS está lenta, el mismo APK se puede construir en la máquina:

```bash
eas build --platform android --profile preview --local
```

Requiere JDK 17 y el Android SDK, y en Windows hay que ejecutarlo dentro de WSL2.
