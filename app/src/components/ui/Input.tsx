import type { ComponentProps } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";

export interface InputProps extends Omit<TextInputProps, "ref"> {
  label: string;
  error?: string;
  disabled?: boolean;
  ref?: ComponentProps<typeof TextInput>["ref"];
}

export function Input({
  label,
  error,
  disabled,
  editable = true,
  readOnly,
  ref,
  className = "",
  ...props
}: InputProps) {
  const isDisabled = Boolean(disabled || !editable || readOnly);
  const border = error ? "border-danger" : "border-outline focus:border-focus";
  const background = isDisabled ? "bg-surface-muted" : "bg-surface";

  return (
    <View className="gap-1.5">
      <Text className="font-body text-label font-medium text-ink">{label}</Text>
      <TextInput
        {...props}
        ref={ref}
        accessibilityLabel={props.accessibilityLabel ?? label}
        accessibilityHint={error ?? props.accessibilityHint}
        accessibilityState={{ ...props.accessibilityState, disabled: isDisabled }}
        editable={!isDisabled}
        className={`min-h-control rounded-control border px-3 py-2 font-body text-body text-ink placeholder:text-muted ${border} ${background} ${className}`}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" className="font-body text-caption text-danger">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
