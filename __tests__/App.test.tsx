/**
 * @format
 */

import React from 'react';
import { Alert } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';

describe('TaskManagerAuthApp authentication flows', () => {
  let alertSpy: jest.SpyInstance;

  beforeEach(() => {
    alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    alertSpy.mockRestore();
  });

  test('renders Sign Up screen initially, registers multiple users, and verifies login alerts', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    // 1. Initial render must show Sign Up screen
    expect(renderer.root.findByProps({ testID: 'signup-fullname' })).toBeTruthy();
    expect(renderer.root.findByProps({ testID: 'signup-register-btn' })).toBeTruthy();

    // 2. Register User 1
    await act(async () => {
      renderer.root.findByProps({ testID: 'signup-fullname' }).props.onChangeText('Lois Becket');
      renderer.root.findByProps({ testID: 'signup-email' }).props.onChangeText('Loisbecket@gmail.com');
      renderer.root.findByProps({ testID: 'signup-dob' }).props.onChangeText('18/03/2024');
      renderer.root.findByProps({ testID: 'signup-phone' }).props.onChangeText('(454) 726-0592');
      renderer.root.findByProps({ testID: 'signup-password' }).props.onChangeText('secret123');
    });

    await act(async () => {
      renderer.root.findByProps({ testID: 'signup-register-btn' }).props.onPress();
    });

    // Should automatically switch to Login screen via conditional rendering
    expect(renderer.root.findByProps({ testID: 'login-email' })).toBeTruthy();
    expect(renderer.root.findByProps({ testID: 'login-submit-btn' })).toBeTruthy();

    // 3. Switch back to Sign Up and register User 2 (multi-user support)
    await act(async () => {
      renderer.root.findByProps({ testID: 'login-signup-link' }).props.onPress();
    });

    await act(async () => {
      renderer.root.findByProps({ testID: 'signup-fullname' }).props.onChangeText('Alex Carter');
      renderer.root.findByProps({ testID: 'signup-email' }).props.onChangeText('alex@example.com');
      renderer.root.findByProps({ testID: 'signup-password' }).props.onChangeText('pass456');
    });

    await act(async () => {
      renderer.root.findByProps({ testID: 'signup-register-btn' }).props.onPress();
    });

    // 4. Test invalid credentials -> "User not found"
    await act(async () => {
      renderer.root.findByProps({ testID: 'login-email' }).props.onChangeText('wrong@example.com');
      renderer.root.findByProps({ testID: 'login-password' }).props.onChangeText('wrongpass');
    });

    await act(async () => {
      renderer.root.findByProps({ testID: 'login-submit-btn' }).props.onPress();
    });

    expect(alertSpy).toHaveBeenCalledWith('Login', 'User not found');

    // 5. Test valid User 1 credentials -> "User login successfully"
    alertSpy.mockClear();
    await act(async () => {
      renderer.root.findByProps({ testID: 'login-email' }).props.onChangeText('loisbecket@gmail.com');
      renderer.root.findByProps({ testID: 'login-password' }).props.onChangeText('secret123');
    });

    await act(async () => {
      renderer.root.findByProps({ testID: 'login-submit-btn' }).props.onPress();
    });

    expect(alertSpy).toHaveBeenCalledWith('Login', 'User login successfully');

    // 6. Test valid User 2 credentials -> "User login successfully"
    alertSpy.mockClear();
    await act(async () => {
      renderer.root.findByProps({ testID: 'login-email' }).props.onChangeText('alex@example.com');
      renderer.root.findByProps({ testID: 'login-password' }).props.onChangeText('pass456');
    });

    await act(async () => {
      renderer.root.findByProps({ testID: 'login-submit-btn' }).props.onPress();
    });

    expect(alertSpy).toHaveBeenCalledWith('Login', 'User login successfully');
  });
});
