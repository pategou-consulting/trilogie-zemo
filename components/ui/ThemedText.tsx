import { Text, TextProps } from 'react-native';
import { useThemeColors } from '@/hooks/UseThemeColors';

interface Props extends TextProps {
  variant?: 'h1' | 'h2' | 'body' | 'caption';
  className?: string;
}

export function ThemedText({ variant = 'body', className, style, ...props }: Props) {
  const colors = useThemeColors();
  
  const variantStyles = {
    h1: "text-3xl font-bold",
    h2: "text-xl font-semibold",
    body: "text-base",
    caption: "text-sm opacity-60",
  };

  return (
    <Text 
      className={`${variantStyles[variant]} ${className}`}
      style={[{ color: colors.text }, style]}
      {...props}
    />
  );
}