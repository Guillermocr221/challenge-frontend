import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { Text, type TextVariant } from '@/components/ui/Text';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  /** Pregunta principal */
  title: string;
  /** Texto de apoyo debajo del título */
  description?: React.ReactNode;
  /** Ícono de Ionicons o un nodo propio (ilustración / svg) */
  icon?: IoniconName | React.ReactNode;
  confirmLabel?: string;
  onConfirm?: () => void;
  cancelLabel?: string;
  /** Tipografía del título. Por defecto la del sheet de confirmación. */
  titleVariant?: TextVariant;
  descriptionVariant?: TextVariant;
  /** Color de título y descripción (clase de Tailwind). */
  textClassName?: string;
  /** Reemplaza el link de "Cancelar" por un pie propio. */
  footer?: React.ReactNode;
  /** Permite cerrar tocando el backdrop. Desactívalo en acciones críticas. */
  dismissOnBackdrop?: boolean;
  children?: React.ReactNode;
}

const COLOR_AZUL_KAMBISTA = '#060F26';

export function BottomSheet({
  visible,
  onClose,
  title,
  description,
  icon = 'receipt-outline',
  confirmLabel = 'AGREGAR',
  onConfirm,
  cancelLabel = 'Cancelar',
  titleVariant = 'b1-app/medium',
  descriptionVariant = 'b1-app/regular',
  textClassName = 'text-azulkambista',
  footer,
  dismissOnBackdrop = true,
  children,
}: BottomSheetProps) {
  const { bottom } = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <Pressable
        className="flex-1 bg-black/40 justify-end"
        onPress={dismissOnBackdrop ? onClose : undefined}
      >
        {/* Hoja: el Pressable interno evita que el tap se propague al backdrop */}
        <Pressable
          onPress={() => {}}
          className="bg-white rounded-t-card px-gutter pt-gutter items-center gap-[16px]"
          style={{ paddingBottom: bottom + 24 }}
        >
          {typeof icon === 'string' ? (
            <Ionicons
              name={icon as IoniconName}
              size={32}
              color={COLOR_AZUL_KAMBISTA}
            />
          ) : (
            icon
          )}

          <Text variant={titleVariant} className={`${textClassName} text-center`}>
            {title}
          </Text>

          {description && (
            <Text
              variant={descriptionVariant}
              className={`${textClassName} text-center`}
            >
              {description}
            </Text>
          )}

          {children}

          <View className="w-full gap-[12px] mt-[8px]">
            {onConfirm && (
              <Button
                title={confirmLabel}
                variant="secondary"
                onPress={onConfirm}
              />
            )}

            {footer}

            {!footer && cancelLabel && (
              <Pressable onPress={onClose} hitSlop={8} className="self-center">
                <Text
                  variant="b2-app/regular"
                  className="text-gray-60 underline"
                >
                  {cancelLabel}
                </Text>
              </Pressable>
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
