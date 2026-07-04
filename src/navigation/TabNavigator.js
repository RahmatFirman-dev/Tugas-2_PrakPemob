import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import RingkasanScreen from '../screens/RingkasanScreen';
import DaftarPertemuanScreen from '../screens/DaftarPertemuanScreen';
import JadwalHariScreen from '../screens/JadwalHariScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textTertiary,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{ tabBarIcon: ({ color, size }) => <Feather name="grid" size={size - 2} color={color} /> }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{ tabBarIcon: ({ color, size }) => <Feather name="list" size={size - 2} color={color} /> }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalHariScreen}
          options={{ tabBarIcon: ({ color, size }) => <Feather name="calendar" size={size - 2} color={color} /> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
