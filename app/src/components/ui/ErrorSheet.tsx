import React from 'react';
import { Linking, Pressable } from 'react-native';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Text } from '@/components/ui/Text';
import type { APIError } from '@/types/api';

interface ErrorSheetProps {
  visible: boolean;
  /** Título devuelto por el servicio (ej. "¡Vaya!" / "DNI en uso") */
  title?: string;
  /** Mensaje devuelto por el servicio */
  message?: React.ReactNode;
  onClose: () => void;
  confirmLabel?: string;
  /** Acción secundaria. Por defecto abre WhatsApp si hay supportUrl. */
  supportLabel?: string;
  supportUrl?: string;
  onSupportPress?: () => void;
}

const DEFAULT_SUPPORT_URL = 'https://wa.me/51999999999';

export function ErrorSheet({
  visible,
  title = '¡Vaya!',
  message,
  onClose,
  confirmLabel = 'ACEPTAR',
  supportLabel = 'Contacta a soporte',
  supportUrl = DEFAULT_SUPPORT_URL,
  onSupportPress,
}: ErrorSheetProps) {
  function handleSupport() {
    if (onSupportPress) return onSupportPress();
    // openURL puede rechazar si no hay app capaz de abrir el enlace
    Linking.openURL(supportUrl).catch(() => {});
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      icon={null}
      title={title}
      description={message}
      titleVariant="h2-app/semibold"
      descriptionVariant="b1-app/semibold"
      textClassName="text-secondary"
      confirmLabel={confirmLabel}
      onConfirm={onClose}
      footer={
        <Pressable onPress={handleSupport} hitSlop={8} className="self-center">
          <Text variant="b1-app/regular" className="text-secondary">
            ¿Problemas?{' '}
            <Text variant="b1-app/regular" className="text-secondary underline">
              {supportLabel}
            </Text>
          </Text>
        </Pressable>
      }
    />
  );
}

/** Atajo para pintar una respuesta de error del API tal cual llega. */
export function useApiErrorSheet(error: APIError | null) {
  return {
    visible: Boolean(error),
    title: error?.data.title,
    message: error?.data.message,
  };
}
