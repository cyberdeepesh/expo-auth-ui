import React, { useState, useRef } from 'react';
import { Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OTPScreen({ navigation }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text.slice(-1); // Always take the last character
    setOtp(newOtp);

    // Move to next input if text is entered
    if (text && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e, index) => {
    // Move to previous input on backspace if current is empty
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <View className="flex-1 bg-slate-950">
      {/* Cinematic Background Accents */}
      <View className="absolute top-[-10%] left-[-20%] h-[500px] w-[500px] rounded-full bg-rose-600/10 blur-[100px]" />
      <View className="absolute bottom-[-10%] right-[-20%] h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[80px]" />

      <SafeAreaView className="flex-1 px-6">
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          className="flex-1 justify-center"
        >
          {/* Header Section */}
          <View className="mb-12 items-center">
            <View className="mb-6 h-20 w-20 items-center justify-center rounded-3xl border border-rose-500/30 bg-rose-500/10 shadow-2xl shadow-rose-500/20">
              <Text className="text-4xl">🔐</Text>
            </View>
            <Text className="text-3xl font-black tracking-tight text-white">Verification</Text>
            <Text className="mt-3 text-center text-slate-400 leading-6 px-4">
              We've sent a 6-digit code to your {"\n"}
              <Text className="text-rose-400 font-bold">registered device</Text>
            </Text>
          </View>

          {/* Glass OTP Grid */}
          <View className="flex-row justify-between mb-10">
            {otp.map((digit, index) => (
              <View 
                key={index} 
                className={`h-14 w-[14%] items-center justify-center rounded-2xl border ${
                  otp[index] ? 'border-rose-500 bg-rose-500/10' : 'border-white/10 bg-white/5'
                } shadow-2xl`}
              >
                <TextInput
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  value={digit}
                  onChangeText={(text) => handleChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectionColor="#f43f5e"
                  className="w-full text-center text-2xl font-black text-white"
                />
              </View>
            ))}
          </View>

          {/* Action Area */}
          <View className="space-y-6">
            <TouchableOpacity
              activeOpacity={0.8}
              className="h-16 w-full items-center justify-center rounded-2xl bg-rose-600 shadow-2xl shadow-rose-600/40"
              onPress={() => navigation.navigate('Profile')}
            >
              <Text className="text-lg font-bold uppercase tracking-widest text-white">Verify & Proceed</Text>
            </TouchableOpacity>

            {/* Resend & Timer Row */}
            <View className="flex-row items-center justify-center space-x-2 mt-3">
              <Text className="text-slate-500">Didn't receive code?</Text>
              <TouchableOpacity onPress={() => alert('Code Resent!')}>
                <Text className="font-bold text-rose-400">Resend Code</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Floating Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="absolute top-4 left-0 h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
          >
            <Text className="text-white text-lg">←</Text>
          </TouchableOpacity>

        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}