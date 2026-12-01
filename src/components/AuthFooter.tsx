import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';
import CustomButton from './CustomButton';

interface AuthFooterProps {
  promptText: string;
  actionText: string;
  onActionPress: () => void;
  actionTestID?: string;
}

const AuthFooter: React.FC<AuthFooterProps> = ({
  promptText,
  actionText,
  onActionPress,
  actionTestID,
}) => {
  return (
    <View style={styles.footerRow}>
      <Text style={styles.promptText}>{promptText} </Text>
      <CustomButton
        title={actionText}
        variant="link"
        onPress={onActionPress}
        testID={actionTestID}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 22,
    paddingBottom: 24,
  },
  promptText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});

export default AuthFooter;
