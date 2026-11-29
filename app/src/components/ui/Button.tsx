import { Pressable, Text, type PressableProps } from "react-native";

export interface ButtonProps extends Omit<PressableProps, "children"> {
  label: string;
}

export function Button({ label, disabled, className = "", ...props }: ButtonProps) {
  const background = disabled ? "bg-brand-disabled" : "bg-brand active:bg-brand-pressed";

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ ...props.accessibilityState, disabled: Boolean(disabled) }}
      disabled={disabled}
      className={`min-h-control items-center justify-center rounded-control border-2 border-transparent px-4 py-2 focus:border-focus ${background} ${className}`}
    >
      <Text className="text-center font-body text-body font-semibold text-ink">{label}</Text>
    </Pressable>
  );
}
