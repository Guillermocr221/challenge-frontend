import { KeyboardAvoidingView, ScrollView, type ScrollViewProps } from "react-native";

interface FormScrollViewProps extends ScrollViewProps {
  /**
   * Desactívalo si quien llama ya envuelve el scroll en su propio
   * KeyboardAvoidingView (la hoja de agregar cuenta), para no sumar dos veces
   * el alto del teclado.
   */
  avoidKeyboard?: boolean;
  /** Alto fijo por encima del scroll (headers) que el teclado no debe contar. */
  keyboardVerticalOffset?: number;
}

/**
 * ScrollView para pantallas con formularios: deja el campo enfocado visible
 * cuando sube el teclado.
 *
 * Android no redimensiona la ventana con el modo edge-to-edge activo, así que
 * `softwareKeyboardLayoutMode: "resize"` no basta: el espacio lo aporta el
 * KeyboardAvoidingView y el ScrollView desplaza hasta el campo con foco.
 */
export function FormScrollView({
  avoidKeyboard = true,
  keyboardVerticalOffset = 0,
  ...props
}: FormScrollViewProps) {
  const scroll = (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
      {...props}
    />
  );

  if (!avoidKeyboard) return scroll;

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior="padding"
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      {scroll}
    </KeyboardAvoidingView>
  );
}
