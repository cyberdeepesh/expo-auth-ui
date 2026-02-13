import React from 'react';
import { Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen({ navigation }) {
  return (
    <View className="flex-1 bg-slate-950">
      {/* Dynamic Background Aura */}
      <View className="absolute top-[-50] right-[-50] h-96 w-96 rounded-full bg-rose-600/15 blur-[120px]" />
      <View className="absolute bottom-[10%] left-[-50] h-96 w-96 rounded-full bg-indigo-600/10 blur-[100px]" />

      <SafeAreaView className="flex-1">
        <ScrollView showsVerticalScrollIndicator={false} className="px-6">
          
          {/* Header & Back Action */}
          <View className="mt-4 flex-row items-center justify-between">
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              className="h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
            >
              <Text className="text-white text-lg">←</Text>
            </TouchableOpacity>
            <Text className="text-lg font-bold text-white">Profile</Text>
            <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Text className="text-white">⚙️</Text>
            </TouchableOpacity>
          </View>

          {/* Profile Hero Section */}
          <View className="mt-8 items-center">
            <View className="relative">
              <View className="h-28 w-28 rounded-full border-2 border-rose-500 p-1 shadow-2xl shadow-rose-500/50">
                <View className="h-full w-full overflow-hidden rounded-full bg-slate-800">
                  <Image 
                    source={{ uri: 'https://deepeshdcd.vercel.app/_next/image?url=%2Fmypic.jpg&w=1920&q=75' }} 
                    className="h-full w-full"
                  />
                </View>
              </View>
              <TouchableOpacity className="absolute bottom-0 right-0 h-8 w-8 items-center justify-center rounded-full bg-rose-600 border-2 border-slate-950">
                <Text className="text-[10px] text-white">✏️</Text>
              </TouchableOpacity>
            </View>
            
            <Text className="mt-4 text-2xl font-black tracking-tight text-white">Deepesh Kumar</Text>
            <Text className="text-slate-400 font-medium tracking-wide text-xs uppercase opacity-70">Premium Member</Text>
          </View>

          {/* Stats Glass Card */}
          <View className="mt-8 flex-row justify-between rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-xl">
            {[
              { label: 'Projects', val: '130+' },
              { label: 'Students', val: '300+' },
              { label: 'Podcasts', val: '3' }
            ].map((stat, i) => (
              <View key={i} className="items-center">
                <Text className="text-xl font-black text-white">{stat.val}</Text>
                <Text className="text-[10px] font-bold uppercase tracking-tighter text-slate-500">{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Menu Sections */}
          <View className="mt-8 space-y-4">
            <Text className="ml-2 text-[10px] font-black uppercase tracking-[3px] text-rose-500/80">Account Settings</Text>
            
            {[
              { title: 'Personal Information', icon: '👤', sub: 'Name, email, and security' },
              { title: 'Payment Methods', icon: '💳', sub: 'Manage your subscriptions' },
              { title: 'Privacy Policy', icon: '🛡️', sub: 'Your data and security' },
              { title: 'Invite Friends', icon: '🎁', sub: 'Get $20 for every referral' }
            ].map((item, index) => (
              <TouchableOpacity 
                key={index}
                className="flex-row items-center rounded-[24px] border border-white/5 bg-white/5 p-4 active:bg-white/10"
              >
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80">
                  <Text className="text-xl">{item.icon}</Text>
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-sm font-bold text-white">{item.title}</Text>
                  <Text className="text-xs text-slate-500">{item.sub}</Text>
                </View>
                <Text className="text-slate-600">❯</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity 
            onPress={() => navigation.navigate('Home')}
            className="my-10 h-16 w-full items-center justify-center rounded-[24px] border border-rose-500/20 bg-rose-500/5"
          >
            <Text className="font-bold tracking-widest text-rose-500 uppercase">Logout Account</Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}