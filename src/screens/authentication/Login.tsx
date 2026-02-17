// SomeScreen.tsx
import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import ButtonComponent from '../../components/ButtonComponent';
import PasswordComponent from '../../components/PasswordComponent';

const Login = () => {
    // for email 
    const [email, setEmail] = useState('');
    const [confirm, setConfirm] = useState('');
    // for password 
    const [password, setPassword] = useState('');

    const isInvalid = !email || !password;


    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({ password: false, confirmPassword: false });

    // const validate = () => {
    //     const newErrors = { password: false, confirmPassword: false };
    //     if (password.length < 6) newErrors.password = true;
    //     if (password !== confirmPassword) newErrors.confirmPassword = true;
    //     setErrors(newErrors);
    //     return !newErrors.password && !newErrors.confirmPassword;
    // };

    return (
        <View style={{ padding: 16 }}>
            <View style={[styles.container]}>
                <TextInput
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    style={[styles.input]}
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="none"
                    autoCorrect={false}
                />
            </View>
            <View style={{ height: 10 }} />
            {/* <TextInput
        placeholder="Confirm Email"
        value={confirm}
        onChangeText={setConfirm}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      /> */}
            <PasswordComponent
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password"
                error={errors.password}
            />
            {errors.password && <Text style={{ color: '#ef4444', fontSize: 12 }}>Password too short</Text>}
            <View style={{ height: 10 }} />
            <ButtonComponent
                title="Submit"
                onPress={() => { console.log("HELLO WORLD") }}
                disabled={isInvalid}
            />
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
export default Login;
