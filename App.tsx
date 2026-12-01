import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { COLORS } from './src/constants/theme';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import { ScreenName, User } from './src/types/auth';

function App(): React.JSX.Element {
  // Initial screen is always the Sign Up screen as required
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('signup');

  // Stores multiple registered users as an array of objects using standard useState
  const [users, setUsers] = useState<User[]>([]);

  const handleRegisterUser = (newUser: User) => {
    setUsers(prevUsers => [...prevUsers, newUser]);
    // Automatically navigate to Login screen using conditional rendering
    setCurrentScreen('login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
        translucent={false}
      />
      <View style={styles.container}>
        {currentScreen === 'signup' ? (
          <SignUpScreen
            onRegister={handleRegisterUser}
            onSwitchToLogin={() => setCurrentScreen('login')}
          />
        ) : (
          <LoginScreen
            users={users}
            onSwitchToSignUp={() => setCurrentScreen('signup')}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0,
    paddingBottom: Platform.OS === 'android' ? 12 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;
