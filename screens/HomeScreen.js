import React from 'react';
import { Text, View, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen({ navigation }) {
  return (
    <View className="flex-1 bg-slate-950">
      {/* Optional: Add a subtle decorative glow in the background */}
      <View className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl" />
      
      <SafeAreaView className="flex-1 items-center justify-center px-6">
        
        {/* Main Glass Card */}
        <View className="w-full rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl">
          
          <Text className="mb-2 text-center text-3xl font-extrabold tracking-tight text-white">
            Welcome Back
          </Text>
          <Text className="mb-10 text-center text-base text-slate-400">
            Securely access your account and dashboard
          </Text>

          <View className="flex-col gap-y-4">
            {/* Primary Glass Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              className="h-14 w-full items-center justify-center rounded-2xl bg-rose-600 shadow-lg shadow-rose-500/50"
              onPress={() => navigation.navigate('Login')}>
              <Text className="text-lg font-bold text-white">Sign In</Text>
            </TouchableOpacity>

            {/* Secondary Outlined Glass Button */}
            <TouchableOpacity
              activeOpacity={0.7}
              className="h-14 w-full items-center justify-center rounded-2xl border border-white/30 bg-white/5"
              onPress={() => navigation.navigate('Signup')}>
              <Text className="text-lg font-semibold text-white">Create Account</Text>
            </TouchableOpacity>
          </View>

        </View>

        {/* Footer Link */}
        <TouchableOpacity className="mt-8">
          <Text className="text-slate-500">
            Forgot password? <Text className="text-rose-400 font-medium">Reset here</Text>
          </Text>
        </TouchableOpacity>
        
      </SafeAreaView>
    </View>
  );
}