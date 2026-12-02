import React from "react";
import { FlatList, Modal, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";

export interface SheetOption {
  id: string;
  /** Texto principal de la fila. */
  name: string;
  /** Segunda línea opcional (p. ej. el número de cuenta enmascarado). */
  detail?: string;
}

interface OptionSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  options: readonly SheetOption[];
  value?: string | null;
  onSelect: (id: string) => void;
  /** Pie fijo de la hoja, p. ej. el botón "Agregar cuenta". */
  footer?: React.ReactNode;
  emptyLabel?: string;
}

/**
 * Hoja inferior con una lista de opciones.
 * `BottomSheet` está pensado para confirmaciones (contenido centrado, ícono y
 * link de cancelar), así que las listas del flujo de operación usan esta.
 */
export function OptionSheet({
  visible,
  onClose,
  title,
  options,
  value,
  onSelect,
  footer,
  emptyLabel = "No hay opciones disponibles.",
}: OptionSheetProps) {
  const { bottom } = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable className="flex-1 justify-end bg-black/40" onPress={onClose}>
        <Pressable
          onPress={() => {}}
          className="max-h-[75%] rounded-t-card bg-white pt-gutter"
          style={{ paddingBottom: bottom + 16 }}
        >
          <Text variant="b1-app/semibold" className="px-gutter text-secondary">
            {title}
          </Text>

          <View className="mt-[16px] h-[1px] bg-gray-25" />

          <FlatList
            data={options}
            keyExtractor={(option) => option.id}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <Text variant="b2-app/regular" className="px-gutter py-[24px] text-gray-40">
                {emptyLabel}
              </Text>
            }
            ItemSeparatorComponent={() => <View className="h-[1px] bg-gray-20" />}
            renderItem={({ item }) => {
              const isSelected = item.id === value;

              return (
                <Pressable
                  onPress={() => onSelect(item.id)}
                  className="px-gutter py-[14px]"
                >
                  <Text
                    variant={isSelected ? "b1-app/semibold" : "b2-app/medium"}
                    className="text-secondary"
                  >
                    {item.name}
                  </Text>
                  {item.detail && (
                    <Text variant="b3-app/regular" className="mt-[2px] text-gray-60">
                      {item.detail}
                    </Text>
                  )}
                </Pressable>
              );
            }}
          />

          {footer && (
            <View className="border-t border-gray-20 px-gutter pt-[16px]">{footer}</View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
