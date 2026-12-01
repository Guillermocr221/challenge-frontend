import React from 'react';
import { Pressable, PressableProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui/Text';

interface CheckboxProps extends Omit<PressableProps, 'onPress'> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  /** Alternativa a `label` cuando el texto lleva enlaces o negritas. */
  children?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  checked,
  onChange,
  label,
  children,
  disabled = false,
  className = '',
  ...props
}: CheckboxProps) {
  const boxStyle = checked
    ? 'bg-secondary border-secondary'
    : 'bg-white border-gray-25';

  return (
    <Pressable
      role="checkbox"
      aria-checked={checked}
      aria-disabled={disabled}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      hitSlop={8}
      className={`flex-row items-center gap-[8px] ${
        disabled ? 'opacity-50' : ''
      } ${className}`}
      {...props}
    >
      <View
        className={`w-[24px] h-[24px] rounded-[6px] border-2 items-center justify-center ${boxStyle}`}
      >
        {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
      </View>

      {children ??
        (label ? (
          <Text variant="b3-app/medium" className="text-gray-60">
            {label}
          </Text>
        ) : null)}
    </Pressable>
  );
}
