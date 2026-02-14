import { View, TextInput, TextInputProps } from 'react-native';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';

interface InputProps extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  label?: string;
}

export function ZemoInput({ icon, label, ...props }: InputProps) {
  const colors = useThemeColors();

  return (
    <View className="mb-5">
      {label && <ThemedText variant="caption" className="mb-2 ml-1 uppercase">{label}</ThemedText>}
      <View 
        className="flex-row items-center h-14 rounded-2xl px-4 border"
        style={{ backgroundColor: colors.card, borderColor: colors.border }}
      >
        {icon && <Ionicons name={icon} size={20} color={colors.primary} style={{ marginRight: 12 }} />}
        <TextInput
          placeholderTextColor={colors.textSecondary}
          className="flex-1 text-white text-base"
          {...props}
        />
      </View>
    </View>
  );
}