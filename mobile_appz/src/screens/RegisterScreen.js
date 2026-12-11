import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useAuth } from '../contexts/AuthContext';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    role: 'STUDENT',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    const { email, password, confirmPassword, firstName, lastName } = formData;

    if (!email || !password || !firstName || !lastName) {
      Alert.alert('Error', 'Please fill in all required fields');
      return false;
    }

    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return false;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const { confirmPassword, ...registrationData } = formData;
      await register(registrationData);
    } catch (error) {
      Alert.alert('Registration Failed', error.message || 'Unable to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoWrap}>
            <Ionicons name="person-add" size={32} color={theme.colors.primary} />
          </View>

          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>join our reading community.</Text>

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>First name</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={formData.firstName}
                  onChangeText={(v) => handleInputChange('firstName', v)}
                  placeholder="First name"
                  placeholderTextColor={theme.colors.text.hint}
                  autoCapitalize="words"
                />
              </View>
            </View>
            <View style={styles.half}>
              <Text style={styles.label}>Last name</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={formData.lastName}
                  onChangeText={(v) => handleInputChange('lastName', v)}
                  placeholder="Last name"
                  placeholderTextColor={theme.colors.text.hint}
                  autoCapitalize="words"
                />
              </View>
            </View>
          </View>

          <Text style={styles.label}>Email</Text>
          <View style={styles.inputRow}>
            <Ionicons name="mail-outline" size={20} color={theme.colors.text.secondary} />
            <TextInput
              style={[styles.input, styles.inputWithIcon]}
              value={formData.email}
              onChangeText={(v) => handleInputChange('email', v)}
              placeholder="you@example.com"
              placeholderTextColor={theme.colors.text.hint}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Text style={styles.label}>Role</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.role}
              onValueChange={(v) => handleInputChange('role', v)}
              style={styles.picker}
            >
              <Picker.Item label="Student" value="STUDENT" />
              <Picker.Item label="Staff" value="STAFF" />
            </Picker>
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputRow}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.colors.text.secondary} />
            <TextInput
              style={[styles.input, styles.inputWithIcon]}
              value={formData.password}
              onChangeText={(v) => handleInputChange('password', v)}
              placeholder="Minimum 8 characters"
              placeholderTextColor={theme.colors.text.hint}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color={theme.colors.text.secondary}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Confirm password</Text>
          <View style={styles.inputRow}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.colors.text.secondary} />
            <TextInput
              style={[styles.input, styles.inputWithIcon]}
              value={formData.confirmPassword}
              onChangeText={(v) => handleInputChange('confirmPassword', v)}
              placeholder="Re-enter your password"
              placeholderTextColor={theme.colors.text.hint}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.linkText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 40,
  },
  logoWrap: {
    width: 76,
    height: 76,
    borderRadius: 26,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 20,
    elevation: 4,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  title: {
    fontSize: 30,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.heading,
  },
  subtitle: {
    fontSize: 20,
    color: theme.colors.text.secondary,
    fontFamily: theme.fonts.heading,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  half: {
    width: '48%',
  },
  label: {
    fontSize: 14,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.bold,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 54,
    marginBottom: 16,
    elevation: 2,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.body,
  },
  inputWithIcon: {
    marginLeft: 12,
  },
  pickerContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  picker: {
    height: 54,
    color: theme.colors.text.primary,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 22,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    elevation: 6,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.primaryLight,
  },
  buttonText: {
    fontSize: 17,
    color: '#fff',
    fontFamily: theme.fonts.bold,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    fontFamily: theme.fonts.body,
  },
  linkText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: theme.fonts.bold,
  },
});

export default RegisterScreen;