import React from 'react';
import { View, ViewProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from "@/components/ui/Text";

interface HighlightProps extends ViewProps {
  variant?: 'info' | 'warning';
  children: React.ReactNode;
  className?: string;
}

export function Highlight({
  variant = 'info',
  children,
  className = '',
  ...props
}: HighlightProps) {
  const isWarning = variant === 'warning';

  const containerStyle = isWarning ? 'bg-brown-lighter' : 'bg-informative-lighter';
  const textStyle = isWarning ? 'text-brown-dark' : 'text-informative-dark';

  return (
    <View
      className={`w-full min-h-[69px] rounded-[8px] p-[12px] gap-[12px] flex-row items-center ${containerStyle} ${className}`}
      {...props}
    >
      {/* Wrapper con text-* para heredar el token de color al ícono sin hardcodear hex */}
      <Text variant="b1-app/medium" className={textStyle}>
        <Ionicons name="information-circle-outline" size={20} />
      </Text>

      <Text
        variant="b3-app/medium"
        className={`flex-1 font-['Montserrat'] text-[12px] leading-[15px] tracking-normal ${textStyle}`}
      >
        {children}
      </Text>
    </View>
  );
}