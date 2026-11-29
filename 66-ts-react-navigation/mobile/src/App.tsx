import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomeScreen';
import OrderScreen from './OrderScreen';
import { SettingsScreen } from './SettingsScreen';

const Stack = createNativeStackNavigator();

// The static API: screens by name in the navigator's config.
const Tabs = createBottomTabNavigator({
  screens: {
    Settings: { screen: SettingsScreen },
  },
});

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        {/* A render function as the child: the screen is the component it renders. */}
        <Stack.Screen name="Order">{(props) => <OrderScreen {...props} />}</Stack.Screen>
        <Stack.Screen name="Account" component={Tabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
