import React, { useState } from 'react';
import { View, TextInput, TextInputProps, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui/Text';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
  containerClassName?: string;
  inputWrapperClassName?: string;
}

// Tokens de tailwind.config.js que necesitamos como valor (no como clase)
const COLOR_PLACEHOLDER = '#A7A7A7'; // gray-40
const COLOR_TEXT = '#686868'; // gray-60

export function Input({
  label,
  error,
  isPassword = false,
  containerClassName = '',
  inputWrapperClassName = '',
  style,
  ...props
}: InputProps) {
  const [isHidden, setIsHidden] = useState(isPassword);

  // Asegura sincronización si se pasa secureTextEntry directamente
  const secure = isPassword ? isHidden : props.secureTextEntry;

  return (
    <View className={`w-full gap-[6px] ${containerClassName}`}>
      {label && (
        <Text variant="b2-app/medium" className="text-gray-60">
          {label}
        </Text>
      )}

      <View
        className={`w-full h-[44px] border rounded-control px-[16px] flex-row items-center justify-between ${
          error ? 'border-warning' : 'border-gray-25'
        } ${inputWrapperClassName}`}
      >
        <TextInput
          {...props}
          secureTextEntry={secure}
          placeholderTextColor={props.placeholderTextColor ?? COLOR_PLACEHOLDER}
          // Android pinta un subrayado propio al enfocar
          underlineColorAndroid="transparent"
          className="flex-1 h-full p-0 m-0 font-montserrat-medium text-b2-app text-gray-60"
          style={[
            // react-native-web: quita el anillo de foco del navegador
            { outlineWidth: 0, outlineStyle: 'none', color: COLOR_TEXT } as any,
            style,
          ]}
        />

        {isPassword && (
          <Pressable
            onPress={() => setIsHidden((prev) => !prev)}
            hitSlop={8}
            className="ml-2"
          >
            <Ionicons
              name={isHidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={COLOR_TEXT}
            />
          </Pressable>
        )}
      </View>

      {error && (
        <Text variant="b3-app/semibold" className="text-warning">
          {error}
        </Text>
      )}
    </View>
  );
}
