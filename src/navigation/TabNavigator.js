import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RadioScreen from '../screens/RadioScreen';
import NosotrosScreen from '../screens/NosotrosScreen';
import AjustesScreen from '../screens/AjustesScreen';
import ContactoScreen from '../screens/ContactoScreen';  // Asumo que lo creará
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'transparent',
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Radio') iconName = 'play-circle';
          else if (route.name === 'Nosotros') iconName = 'info-circle';
          else if (route.name === 'Ajustes') iconName = 'cog';
          else if (route.name === 'Contacto') iconName = 'envelope';
          return <FontAwesome name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#F95738',
        tabBarInactiveTintColor: '#555',
      })}
    >
      <Tab.Screen name="Radio" component={RadioScreen} />
      <Tab.Screen name="Nosotros" component={NosotrosScreen} />
      <Tab.Screen name="Ajustes" component={AjustesScreen} />
      <Tab.Screen name="Contacto" component={ContactoScreen} />
    </Tab.Navigator>
  );
}
