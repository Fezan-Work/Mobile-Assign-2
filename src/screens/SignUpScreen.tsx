import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AuthFooter from '../components/AuthFooter';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { ICONS } from '../constants/icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { CountryOption, User } from '../types/auth';

const COUNTRY_OPTIONS: CountryOption[] = [
  { code: 'GB', dialCode: '+44', name: 'United Kingdom', flagKey: 'flagEng' },
  { code: 'US', dialCode: '+1', name: 'United States', flagKey: 'flagUs' },
  { code: 'PK', dialCode: '+92', name: 'Pakistan', flagKey: 'flagPk' },
];

interface SignUpScreenProps {
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onRegister,
  onSwitchToLogin,
}) => {
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [birthDate, setBirthDate] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    COUNTRY_OPTIONS[0],
  );
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [showDateModal, setShowDateModal] = useState<boolean>(false);

  const [pickerDay, setPickerDay] = useState<number>(18);
  const [pickerMonth, setPickerMonth] = useState<number>(3);
  const [pickerYear, setPickerYear] = useState<number>(2002);

  const formatTwoDigits = (num: number): string =>
    num < 10 ? `0${num}` : `${num}`;

  const handleConfirmDate = () => {
    const formatted = `${formatTwoDigits(pickerDay)}/${formatTwoDigits(
      pickerMonth,
    )}/${pickerYear}`;
    setBirthDate(formatted);
    setShowDateModal(false);
  };

  const handleRegister = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedDob = birthDate.trim();
    const trimmedPhone = phoneNumber.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      Alert.alert(
        'Incomplete Details',
        'Please fill in Full Name, Email, and Password to register.',
      );
      return;
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    const newUser: User = {
      fullName: trimmedName,
      email: trimmedEmail,
      birthDate: trimmedDob || undefined,
      phoneNumber: trimmedPhone
        ? `${selectedCountry.dialCode} ${trimmedPhone}`
        : undefined,
      password,
    };

    setFullName('');
    setEmail('');
    setBirthDate('');
    setPhoneNumber('');
    setPassword('');

    onRegister(newUser);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <TouchableOpacity
            testID="signup-back-btn"
            style={styles.backButton}
            onPress={onSwitchToLogin}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go to Login screen">
            <Image
              source={ICONS.backArrow}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Sign up</Text>
          <Text style={styles.subtitle}>Create an account to continue!</Text>
        </View>

        <View style={styles.form}>
          <CustomInput
            testID="signup-fullname"
            label="Full Name"
            placeholder="Lois Becket"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />

          <CustomInput
            testID="signup-email"
            label="Email"
            placeholder="Loisbecket@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomInput
            testID="signup-dob"
            label="Birth of date"
            placeholder="18/03/2024"
            value={birthDate}
            onChangeText={setBirthDate}
            keyboardType="numbers-and-punctuation"
            rightIcon={ICONS.calendar}
            onRightIconPress={() => setShowDateModal(true)}
            rightIconAccessibilityLabel="Select birth date"
          />

          <CustomInput
            testID="signup-phone"
            label="Phone Number"
            placeholder="(454) 726-0592"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            countryFlag={ICONS[selectedCountry.flagKey]}
            onCountryPress={() => setShowCountryModal(true)}
          />

          <CustomInput
            testID="signup-password"
            label="Set Password"
            placeholder="*******"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            containerStyle={styles.lastInput}
          />

          <CustomButton
            testID="signup-register-btn"
            title="Register"
            variant="primary"
            onPress={handleRegister}
            style={styles.registerButton}
          />
        </View>

        <AuthFooter
          promptText="Already have an account?"
          actionText="Login"
          onActionPress={onSwitchToLogin}
          actionTestID="signup-login-link"
        />
      </ScrollView>

      {/* Pure React Native Country Selector Modal */}
      <Modal
        visible={showCountryModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCountryModal(false)}>
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowCountryModal(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select Country</Text>
            {COUNTRY_OPTIONS.map(option => {
              const isSelected = option.code === selectedCountry.code;
              return (
                <TouchableOpacity
                  key={option.code}
                  style={[
                    styles.countryRow,
                    isSelected && styles.countryRowSelected,
                  ]}
                  onPress={() => {
                    setSelectedCountry(option);
                    setShowCountryModal(false);
                  }}>
                  <Image
                    source={ICONS[option.flagKey]}
                    style={styles.modalFlag}
                    resizeMode="contain"
                  />
                  <Text style={styles.countryName}>{option.name}</Text>
                  <Text style={styles.countryDialCode}>{option.dialCode}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Pure React Native Birth Date Picker Modal */}
      <Modal
        visible={showDateModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDateModal(false)}>
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowDateModal(false)}>
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <Text style={styles.modalTitle}>Select Birth Date</Text>
            <View style={styles.datePickerRow}>
              <View style={styles.dateColumn}>
                <Text style={styles.dateColLabel}>Day</Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setPickerDay(d => (d >= 31 ? 1 : d + 1))}>
                  <Text style={styles.stepButtonText}>+</Text>
                </TouchableOpacity>
                <Text style={styles.dateValue}>
                  {formatTwoDigits(pickerDay)}
                </Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setPickerDay(d => (d <= 1 ? 31 : d - 1))}>
                  <Text style={styles.stepButtonText}>-</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dateColumn}>
                <Text style={styles.dateColLabel}>Month</Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setPickerMonth(m => (m >= 12 ? 1 : m + 1))}>
                  <Text style={styles.stepButtonText}>+</Text>
                </TouchableOpacity>
                <Text style={styles.dateValue}>
                  {formatTwoDigits(pickerMonth)}
                </Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setPickerMonth(m => (m <= 1 ? 12 : m - 1))}>
                  <Text style={styles.stepButtonText}>-</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dateColumn}>
                <Text style={styles.dateColLabel}>Year</Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setPickerYear(y => (y >= 2026 ? 1950 : y + 1))}>
                  <Text style={styles.stepButtonText}>+</Text>
                </TouchableOpacity>
                <Text style={styles.dateValue}>{pickerYear}</Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setPickerYear(y => (y <= 1950 ? 2026 : y - 1))}>
                  <Text style={styles.stepButtonText}>-</Text>
                </TouchableOpacity>
              </View>
            </View>

            <CustomButton
              title="Set Date"
              variant="primary"
              onPress={handleConfirmDate}
              style={styles.modalConfirmBtn}
            />
          </View>
        </TouchableOpacity>
      </Modal>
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
    paddingTop: 10,
  },
  topBar: {
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  backButton: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    width: 22,
    height: 22,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.6,
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  form: {
    width: '100%',
  },
  lastInput: {
    marginBottom: 22,
  },
  registerButton: {
    marginTop: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.modalBackdrop,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.modal,
    padding: SPACING.lg,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: RADIUS.input,
  },
  countryRowSelected: {
    backgroundColor: '#EFF6FF',
  },
  modalFlag: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  countryName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  countryDialCode: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  datePickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 18,
  },
  dateColumn: {
    alignItems: 'center',
    width: 80,
  },
  dateColLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  stepButton: {
    width: 40,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  dateValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginVertical: 10,
  },
  modalConfirmBtn: {
    marginTop: 4,
  },
});

export default SignUpScreen;
