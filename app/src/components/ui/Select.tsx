import { useState } from "react";
import { FlatList, Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface SelectOption {
  id: string;
  name: string;
}

export interface SelectProps {
  label: string;
  options: readonly SelectOption[];
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export function Select({
  label,
  options,
  value,
  onValueChange,
  placeholder = "Selecciona una opción",
  error,
  disabled = false,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const { bottom } = useSafeAreaInsets();
  const selectedOption = options.find((option) => option.id === value);
  const border = error ? "border-warning" : "border-gray-25 focus:border-secondary";
  const background = disabled ? "bg-gray-10" : "bg-white";

  function close() {
    setOpen(false);
  }

  return (
    <View className="gap-1.5">
      <Text className="font-montserrat text-b2-app font-medium text-ink">{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={selectedOption ? `${label}, ${selectedOption.name}` : label}
        accessibilityHint={error}
        aria-expanded={open && !disabled}
        disabled={disabled}
        onPress={() => setOpen(true)}
        className={`min-h-control flex-row items-center justify-between gap-3 rounded-control border px-3 py-2 ${border} ${background}`}
      >
        <Text className={`flex-1 font-montserrat text-body ${selectedOption ? "text-ink" : "text-muted"}`}>
          {selectedOption?.name ?? placeholder}
        </Text>
        <View accessible={false} className="mb-1 h-2 w-2 rotate-45 border-b-2 border-r-2 border-ink" />
      </Pressable>
      {error ? (
        <Text accessibilityLiveRegion="polite" className="font-montserrat text-b3-app text-warning">
          {error}
        </Text>
      ) : null}

      <Modal animationType="slide" transparent visible={open && !disabled} onRequestClose={close}>
        <View className="flex-1 justify-end">
          <Pressable accessible={false} onPress={close} className="absolute inset-0 bg-ink/60" />
          <View
            accessibilityViewIsModal
            className="max-h-[75%] rounded-t-card bg-white"
            style={{ paddingBottom: Math.max(bottom, 16) }}
          >
            <View className="flex-row items-center justify-between gap-3 px-gutter pt-3">
              <Text accessibilityRole="header" className="flex-1 font-montserrat text-title font-semibold text-ink">
                {label}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={close}
                className="min-h-control justify-center rounded-control border border-transparent px-2 focus:border-secondary"
              >
                <Text className="font-montserrat text-b2-app font-semibold text-tertiary">Cerrar</Text>
              </Pressable>
            </View>
            <FlatList
              className="mt-2 shrink"
              data={options}
              keyExtractor={(option) => option.id}
              extraData={value}
              ListEmptyComponent={
                <Text className="px-gutter py-3 font-montserrat text-body text-muted">
                  No hay opciones disponibles.
                </Text>
              }
              renderItem={({ item }) => {
                const selected = item.id === value;

                return (
                  <Pressable
                    accessibilityRole="radio"
                    aria-checked={selected}
                    onPress={() => {
                      close();
                      onValueChange(item.id);
                    }}
                    className={`min-h-control justify-center border border-transparent px-gutter py-2 active:bg-gray-20 focus:border-secondary ${selected ? "bg-gray-20" : "bg-white"}`}
                  >
                    <Text className={`font-montserrat text-body text-ink ${selected ? "font-semibold" : ""}`}>
                      {item.name}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
