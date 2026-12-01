import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AuthFooter from '../components/AuthFooter';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { ICONS } from '../constants/icons';
import { COLORS, SPACING } from '../constants/theme';
import { User } from '../types/auth';

interface LoginScreenProps {
  users: User[];
  onSwitchToSignUp: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  users,
  onSwitchToSignUp,
}) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleLogin = () => {
    const normalizedEmail = email.trim().toLowerCase();

    const matchedUser = users.find(
      user =>
        user.email.trim().toLowerCase() === normalizedEmail &&
        user.password === password,
    );

    if (matchedUser) {
      Alert.alert('Login', 'User login successfully');
    } else {
      Alert.alert('Login', 'User not found');
    }
  };

  const handleForgotPassword = () => {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = users.find(
      user => user.email.trim().toLowerCase() === normalizedEmail,
    );

    if (existingUser) {
      Alert.alert(
        'Password Recovery',
        `Account found for ${existingUser.email}. Please contact support or register a new password.`,
      );
    } else {
      Alert.alert(
        'Forgot Password',
        'Enter your registered email address or sign up to create a new account.',
      );
    }
  };

  const handleSocialLogin = (provider: string) => {
    Alert.alert(
      `${provider} Sign-In`,
      `Continue with ${provider} is ready for OAuth integration. Please use Email & Password to test local authentication.`,
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.brandRow}>
          <Image
            source={ICONS.logoShield}
            style={styles.brandIcon}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>Logoipsum</Text>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>{'Sign in to your\nAccount'}</Text>
          <Text style={styles.subtitle}>
            Enter your email and password to log in
          </Text>
        </View>

        <View style={styles.form}>
          <CustomInput
            testID="login-email"
            label="Email"
            placeholder="Loisbecket@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomInput
            testID="login-password"
            label="Password"
            placeholder="*******"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            containerStyle={styles.passwordInput}
          />

          <View style={styles.forgotRow}>
            <CustomButton
              testID="login-forgot-btn"
              title="Forgot Password ?"
              variant="link"
              onPress={handleForgotPassword}
            />
          </View>

          <CustomButton
            testID="login-submit-btn"
            title="Log In"
            variant="primary"
            onPress={handleLogin}
            style={styles.loginButton}
          />

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          <CustomButton
            testID="login-google-btn"
            title="Continue with Google"
            variant="social"
            icon={ICONS.google}
            onPress={() => handleSocialLogin('Google')}
            style={styles.socialButton}
          />

          <CustomButton
            testID="login-facebook-btn"
            title="Continue with Facebook"
            variant="social"
            icon={ICONS.facebook}
            onPress={() => handleSocialLogin('Facebook')}
          />
        </View>

        <AuthFooter
          promptText="Don't have an account?"
          actionText="Sign Up"
          onActionPress={onSwitchToSignUp}
          actionTestID="login-signup-link"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  brandIcon: {
    width: 22,
    height: 22,
  },
  brandName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: 8,
    letterSpacing: -0.3,
  },
  header: {
    marginBottom: 26,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.6,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginTop: 10,
  },
  form: {
    width: '100%',
  },
  passwordInput: {
    marginBottom: 12,
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginBottom: 22,
  },
  loginButton: {
    marginBottom: 2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  dividerText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginHorizontal: 14,
  },
  socialButton: {
    marginBottom: 14,
  },
});

export default LoginScreen;
