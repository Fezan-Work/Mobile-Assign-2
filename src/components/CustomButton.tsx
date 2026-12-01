import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

export type ButtonVariant = 'primary' | 'social' | 'link';

export interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: ImageSourcePropType;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  style,
  textStyle,
  testID,
}) => {
  if (variant === 'link') {
    return (
      <TouchableOpacity
        testID={testID}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
        accessibilityRole="button"
        style={style}>
        <Text style={[styles.linkText, textStyle]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  const isSocial = variant === 'social';

  return (
    <TouchableOpacity
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.82}
      accessibilityRole="button"
      style={[
        styles.baseButton,
        isSocial ? styles.socialButton : styles.primaryButton,
        disabled && styles.disabledButton,
        style,
      ]}>
      <View style={styles.contentRow}>
        {icon ? (
          <Image source={icon} style={styles.buttonIcon} resizeMode="contain" />
        ) : null}
        <Text
          style={[
            isSocial ? styles.socialText : styles.primaryText,
            textStyle,
          ]}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    height: 48,
    borderRadius: RADIUS.button,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    shadowColor: '#253EA7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 4,
    elevation: 3,
  },
  socialButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.socialBorder,
    shadowColor: '#E4E5E7',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 2,
    elevation: 1,
  },
  disabledButton: {
    opacity: 0.6,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    width: 19,
    height: 19,
    marginRight: 10,
  },
  primaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: -0.1,
  },
  socialText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    letterSpacing: -0.1,
  },
  linkText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.link,
  },
});

export default CustomButton;
