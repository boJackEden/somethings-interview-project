import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LoadingScreen } from './src/screens/LoadingScreen';
import { MentorMatchedScreen } from './src/screens/MentorMatchedScreen';
import { useMentor } from './src/hooks/useMentor';
import { colors } from './src/theme/colors';

// Create a client - configured once at app root
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Don't refetch on window focus for mobile (less relevant)
      refetchOnWindowFocus: false,
    },
  },
});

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
  const { mentor, isLoading, error, refetch } = useMentor();

  const handleContinue = () => {
    Alert.alert('Continue', 'Proceeding with this mentor match!');
  };

  const handleFindNewMatch = () => {
    navigation.replace('Loading');
  };

  const handleBack = () => {
    navigation.replace('Loading');
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !mentor) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Failed to load mentor'}</Text>
        <Text style={styles.retryText} onPress={() => refetch()}>
          Tap to retry
        </Text>
      </View>
    );
  }

  return (
    <MentorMatchedScreen
      mentor={mentor}
      onContinue={handleContinue}
      onFindNewMatch={handleFindNewMatch}
      onBack={handleBack}
    />
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F5F1',
  },
  errorText: {
    fontSize: 16,
    color: colors.text.primary,
    marginBottom: 12,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  retryText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
  );
}
