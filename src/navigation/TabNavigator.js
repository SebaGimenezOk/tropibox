import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RadioScreen from '../screens/RadioScreen';
import EventosScreen from '../screens/EventosScreen';
import NosotrosScreen from '../screens/NosotrosScreen';
import AjustesScreen from '../screens/AjustesScreen';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Radio') iconName = 'play-circle';
          else if (route.name === 'Eventos') iconName = 'calendar';
          else if (route.name === 'Nosotros') iconName = 'info-circle';
          else if (route.name === 'Ajustes') iconName = 'cog';
          return <FontAwesome name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#f08a5d',
        tabBarInactiveTintColor: '#555',
      })}
    >
      <Tab.Screen name="Radio" component={RadioScreen} />
      <Tab.Screen name="Eventos" component={EventosScreen} />
      <Tab.Screen name="Nosotros" component={NosotrosScreen} />
      <Tab.Screen name="Ajustes" component={AjustesScreen} />
    </Tab.Navigator>
  );
}
