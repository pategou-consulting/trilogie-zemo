import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { View, Platform } from 'react-native';

export default function TabLayout() {
  const colors = useThemeColors();
  const router = useRouter();

  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.tabIconDefault,
      tabBarStyle: {
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        height: Platform.OS === 'ios' ? 90 : 70,
        paddingBottom: 10,
      },
      headerShown: false,
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Commander',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "map" : "map-outline"} size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="enroll_tab"
        options={{
          title: 'Enrôler',
          tabBarIcon: () => (
            <View 
              className="w-12 h-12 rounded-2xl items-center justify-center -mt-6 shadow-xl shadow-primary/40"
              style={{ backgroundColor: colors.primary }}
            >
              <Ionicons name="add" size={30} color="black" />
            </View>
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault(); 
            router.push('/enrollment'); 
          },
        }}
      />

      <Tabs.Screen
        name="activity"
        options={{
          title: 'Activités',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "time" : "time-outline"} size={22} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}