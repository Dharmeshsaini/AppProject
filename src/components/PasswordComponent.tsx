// CustomPasswordInput.tsx
import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, TextStyle, ViewStyle } from 'react-native';


type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  error?: boolean;
};

const PasswordComponent: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder = 'Password',
  style,
  inputStyle,
  error = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.container, error && styles.errorContainer, style]}>
      <TextInput
       
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        secureTextEntry={!showPassword}
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="password"
      />
      <Pressable
        onPress={() => setShowPassword(!showPassword)}
        style={({ pressed }) => [styles.iconButton, pressed && styles.iconPressed]}
      >
     
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    height: 48,
  },
  errorContainer: {
    borderColor: '#ef4444',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  iconButton: {
    padding: 8,
  },
  iconPressed: {
    opacity: 0.7,
  },
});

export default PasswordComponent;
