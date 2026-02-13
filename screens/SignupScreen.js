import React from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignupScreen({ navigation }) {
  return (
    <View className="flex-1 bg-slate-950">
      {/* Background Decorative Glows */}
      <View className="absolute top-10 right-[-50] h-64 w-64 rounded-full bg-rose-600/20 blur-3xl" />
      <View className="absolute bottom-20 left-[-50] h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl" />

      <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-6">
          
          {/* Header */}
          <View className="mb-10 items-center">
            <Text className="text-4xl font-extrabold tracking-tight text-white">
              Join Us
            </Text>
            <Text className="mt-2 text-slate-400">Create a premium account today</Text>
          </View>

          {/* Form Container (Glass Card) */}
          <View className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
            
            {/* Input Field Helper Component Pattern */}
            {[
              { label: 'Full Name', placeholder: 'John Doe', type: 'default' },
              { label: 'Email', placeholder: 'name@example.com', type: 'email-address' },
              { label: 'Password', placeholder: '••••••••', secure: true },
              { label: 'Confirm Password', placeholder: '••••••••', secure: true },
            ].map((field, index) => (
              <View key={index} className="mb-5">
                <Text className="ml-1 mb-2 text-xs font-semibold uppercase tracking-widest text-rose-400/80">
                  {field.label}
                </Text>
                <TextInput
                  placeholder={field.placeholder}
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  keyboardType={field.type || 'default'}
                  secureTextEntry={field.secure}
                  className="h-14 rounded-2xl border border-white/10 bg-white/5 px-4 text-white focus:border-rose-500/50"
                />
              </View>
            ))}

            {/* Signup Button */}
            <TouchableOpacity 
              activeOpacity={0.8}
              className="mt-4 h-14 items-center justify-center rounded-2xl bg-rose-600 shadow-lg shadow-rose-600/40"
              onPress={() => navigation.navigate('Login')}>
              <Text className="text-lg font-bold text-white">Create Account</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Navigation Links */}
          <View className="mt-8 items-center space-y-4">
            <TouchableOpacity onPress={() => navigation.navigate('Login')} className="flex-row">
              <Text className="text-slate-400">Already have an account? </Text>
              <Text className="font-bold text-rose-400">Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Home')}
              className="rounded-full border border-white/10 bg-white/5 px-6 py-2"
            >
              <Text className="text-xs font-medium text-slate-300">Back to Welcome</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}