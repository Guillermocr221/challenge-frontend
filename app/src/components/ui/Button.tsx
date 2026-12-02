import { Pressable, PressableProps } from 'react-native';
import { Text } from "@/components/ui/Text";

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'default' | 'lighter' | 'secondary';
  className?: string;
}

export function Button({
  title,
  variant = 'default',
  disabled = false,
  className = '',
  ...props
}: ButtonProps) {
  // Si está deshabilitado o se pide explícitamente la variante 'lighter'
  const isLighter = variant === 'lighter' || disabled;

  const containerStyles = isLighter
    ? 'bg-primary-lighter'
    : 'bg-primary ';

  const textStyles = isLighter
    ? 'text-gray-60'
    : 'text-secondary';

  return (
    <Pressable
      disabled={disabled}
      className={`w-full py-4 px-6 rounded-xl items-center justify-center ${containerStyles} ${className} h-[48px]`}
      {...props}
    >
      {/* w-full + text-center en vez de dejar que Android mida el ancho del
          texto: con fuentes personalizadas lo subestima y recorta palabras. */}
      <Text
        variant="b2-app/medium"
        numberOfLines={1}
        className={`w-full text-center uppercase ${textStyles}`}
      >
        {title}
      </Text>
    </Pressable>
  );
}