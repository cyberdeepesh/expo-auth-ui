import React from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }) {
  return (
    <View className="flex-1 bg-slate-950">
      {/* Dynamic Background Accents */}
      <View className="absolute -top-10 -right-20 h-96 w-96 rounded-full bg-rose-600/10 blur-3xl" />
      <View className="absolute bottom-40 -left-20 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-8">
          
          {/* Hero Section */}
          <View className="mb-12">
            <Text className="text-4xl font-black tracking-tighter text-white">
              Login<Text className="text-rose-500">.</Text>
            </Text>
            <Text className="mt-2 text-lg text-slate-400">Welcome back, you've been missed!</Text>
          </View>

          {/* Glass Form Card */}
          <View className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-7">
            
            {/* Input Group */}
            <View className="space-y-4">
              <View>
                <Text className="ml-1 mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</Text>
                <TextInput
                  placeholder="email@example.com"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  inputMode="email"
                  className="h-14 rounded-2xl border border-white/5 bg-slate-900/50 px-5 text-white focus:border-rose-500/40"
                />
              </View>

              <View>
                <Text className="ml-1 mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">Password</Text>
                <TextInput
                  placeholder="Enter your password"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  secureTextEntry
                  className="h-14 rounded-2xl border border-white/5 bg-slate-900/50 px-5 text-white focus:border-rose-500/40"
                />
                <TouchableOpacity className="mt-2 self-end">
                  <Text className="text-xs font-semibold text-rose-400/80 mb-1">Forgot Password?</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Action */}
            <TouchableOpacity 
              activeOpacity={0.9}
              className="h-14 items-center justify-center rounded-2xl bg-rose-600 shadow-xl shadow-rose-600/30"
              onPress={() => navigation.navigate('Otp')}>
              <Text className="text-lg font-bold text-white">Sign In</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center py-2">
              <View className="h-[1px] flex-1 bg-white/10" />
              <Text className="px-4 text-xs font-bold text-slate-600">OR CONTINUE WITH</Text>
              <View className="h-[1px] flex-1 bg-white/10" />
            </View>

            {/* Social Glass Buttons */}
            <View className="flex-row gap-x-4">
              <TouchableOpacity className="flex-1 h-12 flex-row items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <Text className="font-bold text-white">Google</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 h-12 flex-row items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <Text className="font-bold text-white">Apple</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer Navigation */}
          <View className="mt-10 items-center space-y-4">
            <TouchableOpacity onPress={() => navigation.navigate('Signup')} className="flex-row">
              <Text className="text-slate-400">Don't have an account? </Text>
              <Text className="font-bold text-rose-500">Create one</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => navigation.navigate('Home')}
              className="opacity-60"
            >
              <Text className="text-sm text-slate-500 underline">Back to Start</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}