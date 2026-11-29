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
  const border = error ? "border-danger" : "border-outline focus:border-focus";
  const background = disabled ? "bg-surface-muted" : "bg-surface";

  function close() {
    setOpen(false);
  }

  return (
    <View className="gap-1.5">
      <Text className="font-body text-label font-medium text-ink">{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={selectedOption ? `${label}, ${selectedOption.name}` : label}
        accessibilityHint={error}
        aria-expanded={open && !disabled}
        disabled={disabled}
        onPress={() => setOpen(true)}
        className={`min-h-control flex-row items-center justify-between gap-3 rounded-control border px-3 py-2 ${border} ${background}`}
      >
        <Text className={`flex-1 font-body text-body ${selectedOption ? "text-ink" : "text-muted"}`}>
          {selectedOption?.name ?? placeholder}
        </Text>
        <View accessible={false} className="mb-1 h-2 w-2 rotate-45 border-b-2 border-r-2 border-ink" />
      </Pressable>
      {error ? (
        <Text accessibilityLiveRegion="polite" className="font-body text-caption text-danger">
          {error}
        </Text>
      ) : null}

      <Modal animationType="slide" transparent visible={open && !disabled} onRequestClose={close}>
        <View className="flex-1 justify-end">
          <Pressable accessible={false} onPress={close} className="absolute inset-0 bg-ink/60" />
          <View
            accessibilityViewIsModal
            className="max-h-[75%] rounded-t-card bg-surface"
            style={{ paddingBottom: Math.max(bottom, 16) }}
          >
            <View className="flex-row items-center justify-between gap-3 px-gutter pt-3">
              <Text accessibilityRole="header" className="flex-1 font-body text-title font-semibold text-ink">
                {label}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={close}
                className="min-h-control justify-center rounded-control border border-transparent px-2 focus:border-focus"
              >
                <Text className="font-body text-label font-semibold text-focus">Cerrar</Text>
              </Pressable>
            </View>
            <FlatList
              className="mt-2 shrink"
              data={options}
              keyExtractor={(option) => option.id}
              extraData={value}
              ListEmptyComponent={
                <Text className="px-gutter py-3 font-body text-body text-muted">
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
                    className={`min-h-control justify-center border border-transparent px-gutter py-2 active:bg-brand-disabled focus:border-focus ${selected ? "bg-brand-disabled" : "bg-surface"}`}
                  >
                    <Text className={`font-body text-body text-ink ${selected ? "font-semibold" : ""}`}>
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
