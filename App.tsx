import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert } from 'react-native';

import { LoadingScreen } from './src/screens/LoadingScreen';
import { MentorMatchedScreen } from './src/screens/MentorMatchedScreen';
import { mockMentor } from './src/data/mockMentor';

export type RootStackParamList = {
  Loading: undefined;
  MentorMatched: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function LoadingScreenWrapper({
  navigation,
}: {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Loading'>;
}) {
  const handleLoadingComplete = () => {
    navigation.replace('MentorMatched');
  };

  return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
}

function MentorMatchedScreenWrapper({
  navigation,
}: {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MentorMatched'>;
}) {
  const handleContinue = () => {
    Alert.alert('Continue', 'Proceeding with this mentor match!');
  };

  const handleFindNewMatch = () => {
    // Go back to loading to find a new match
    navigation.replace('Loading');
  };

  const handleBack = () => {
    navigation.replace('Loading');
  };

  return (
    <MentorMatchedScreen
      mentor={mockMentor}
      onContinue={handleContinue}
      onFindNewMatch={handleFindNewMatch}
      onBack={handleBack}
    />
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          initialRouteName="Loading"
          screenOptions={{
            headerShown: false,
            animation: 'fade',
          }}
        >
          <Stack.Screen name="Loading" component={LoadingScreenWrapper} />
          <Stack.Screen name="MentorMatched" component={MentorMatchedScreenWrapper} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
