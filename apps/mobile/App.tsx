import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { I18nextProvider } from 'react-i18next';
import i18n from './lib/i18n';
import HomeScreen from './screens/HomeScreen';
import TasksScreen from './screens/TasksScreen';

export type RootStackParamList = {
  Home: undefined;
  Tasks: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'Todozo' }}
          />
          <Stack.Screen 
            name="Tasks" 
            component={TasksScreen}
            options={{ title: 'My Tasks' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </I18nextProvider>
  );
}

