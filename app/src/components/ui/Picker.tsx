import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/Text';
import type { SelectOption } from '@/components/ui/Select';

interface PickerProps {
  visible: boolean;
  options: readonly SelectOption[];
  /** id de la opción seleccionada al abrir */
  value?: string;
  onConfirm: (value: string) => void;
  onCancel: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Filas visibles antes de hacer scroll */
  visibleRows?: number;
}

const ROW_HEIGHT = 38;

export function Picker({
  visible,
  options,
  value,
  onConfirm,
  onCancel,
  confirmLabel = 'Aceptar',
  cancelLabel = 'Cancelar',
  visibleRows = 5,
}: PickerProps) {
  const { bottom } = useSafeAreaInsets();
  // Selección temporal: sólo se confirma al pulsar "Aceptar"
  const [draft, setDraft] = useState<string | undefined>(value);

  // Re-sincroniza cada vez que se reabre, para descartar una selección cancelada
  useEffect(() => {
    if (visible) setDraft(value);
  }, [visible, value]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <Pressable className="flex-1 bg-black/40 justify-end" onPress={onCancel}>
        <Pressable onPress={() => {}} className="bg-white">
          {/* Barra de acciones */}
          <View className="h-[44px] px-[16px] bg-gray-21 flex-row items-center justify-between">
            <Pressable
              hitSlop={8}
              disabled={!draft}
              onPress={() => draft && onConfirm(draft)}
            >
              <Text
                variant="b1-app/semibold"
                className={`text-tertiary ${draft ? '' : 'opacity-40'}`}
              >
                {confirmLabel}
              </Text>
            </Pressable>

            <Pressable hitSlop={8} onPress={onCancel}>
              <Text variant="b1-app/semibold" className="text-tertiary">
                {cancelLabel}
              </Text>
            </Pressable>
          </View>

          {/* Lista de opciones */}
          <ScrollView
            style={{ maxHeight: ROW_HEIGHT * visibleRows }}
            contentContainerStyle={{ paddingBottom: bottom }}
            showsVerticalScrollIndicator={false}
          >
            {options.map((option) => {
              const isSelected = option.id === draft;
              return (
                <Pressable
                  key={option.id}
                  onPress={() => setDraft(option.id)}
                  role="radio"
                  aria-checked={isSelected}
                  className={`h-[${ROW_HEIGHT}px] items-center justify-center ${
                    isSelected ? 'bg-gray-20' : ''
                  }`}
                  style={{ height: ROW_HEIGHT }}
                >
                  <Text
                    variant={isSelected ? 'h2-app/semibold' : 'b2-app/semibold'}
                    className={isSelected ? 'text-gray-60' : 'text-gray-40'}
                    numberOfLines={1}
                  >
                    {option.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
