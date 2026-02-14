import { Pressable, Text } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ZemoButton({ title, onPress, className }: { title: string, onPress: () => void, className?: string }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPressIn={() => (scale.value = withSpring(0.96))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
      className={`bg-primary h-14 rounded-2xl flex-row items-center justify-center shadow-lg shadow-primary/20 ${className}`}
      style={animatedStyle}
    >
      <Text className="text-black font-bold text-lg uppercase tracking-wider">{title}</Text>
    </AnimatedPressable>
  );
}