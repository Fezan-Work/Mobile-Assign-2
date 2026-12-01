import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  KeyboardTypeOptions,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { ICONS } from '../constants/icons';
import { COLORS, RADIUS } from '../constants/theme';

export interface CustomInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  rightIcon?: ImageSourcePropType;
  onRightIconPress?: () => void;
  rightIconAccessibilityLabel?: string;
  countryFlag?: ImageSourcePropType;
  onCountryPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoCorrect = false,
  rightIcon,
  onRightIconPress,
  rightIconAccessibilityLabel,
  countryFlag,
  onCountryPress,
  containerStyle,
  testID,
}) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isPasswordHidden, setIsPasswordHidden] = useState<boolean>(
    secureTextEntry,
  );

  const effectiveSecure = secureTextEntry ? isPasswordHidden : false;

  const handleTogglePassword = () => {
    setIsPasswordHidden(prev => !prev);
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
        ]}>
        {countryFlag ? (
          <TouchableOpacity
            style={styles.countrySelector}
            onPress={onCountryPress}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Select country code">
            <Image
              source={countryFlag}
              style={styles.flagIcon}
              resizeMode="contain"
            />
            <Image
              source={ICONS.chevronDown}
              style={styles.chevronIcon}
              resizeMode="contain"
            />
            <View style={styles.verticalDivider} />
          </TouchableOpacity>
        ) : null}

        <TextInput
          testID={testID}
          style={[
            styles.textInput,
            countryFlag ? styles.textInputWithPrefix : null,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry={effectiveSecure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          selectionColor={COLORS.primary}
        />

        {secureTextEntry ? (
          <TouchableOpacity
            style={styles.rightIconButton}
            onPress={handleTogglePassword}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordHidden ? 'Show password' : 'Hide password'
            }>
            <Image
              source={isPasswordHidden ? ICONS.eyeOff : ICONS.eyeOn}
              style={styles.rightIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <TouchableOpacity
            style={styles.rightIconButton}
            onPress={onRightIconPress}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={rightIconAccessibilityLabel || label}>
            <Image
              source={rightIcon}
              style={styles.rightIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginBottom: 6,
    letterSpacing: -0.1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: RADIUS.input,
    paddingHorizontal: 14,
    shadowColor: '#E4E5E7',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.4,
    shadowRadius: 2,
    elevation: 1,
  },
  inputContainerFocused: {
    borderColor: COLORS.inputBorderFocused,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    paddingRight: 12,
  },
  flagIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  chevronIcon: {
    width: 12,
    height: 12,
    marginLeft: 6,
  },
  verticalDivider: {
    width: 1,
    height: 24,
    backgroundColor: COLORS.divider,
    marginLeft: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
    paddingVertical: 0,
    includeFontPadding: false,
  },
  textInputWithPrefix: {
    paddingLeft: 2,
  },
  rightIconButton: {
    paddingLeft: 10,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: {
    width: 18,
    height: 18,
  },
});

export default CustomInput;
