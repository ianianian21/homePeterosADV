
import React from "react";
import { useRouter } from 'expo-router';
import { Text, View, Image, ScrollView, TouchableOpacity} from "react-native";
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import SearchBar from "../components/SearchBar";


export default function Home() {
  
  const router = useRouter();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, marginTop: 0 }}>
    <ScrollView>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "light grey", padding: 40 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "gold" }}>
          Home Screen!
        </Text>
        <Image
          source={{
            uri: "https://assets-prd.ignimgs.com/2022/09/08/jojo-blogroll-1662678855765.jpg",
          }}
          style={{ width: 450, height: 350, marginBottom: 20, padding: 10, borderRadius: 10, marginTop: 20,  }}
        />
        <SearchBar />
        <Text style={{ fontSize: 16, textAlign: "center", paddingHorizontal: 25, marginBottom: 40, fontFamily: "Arial", fontWeight: "bold" }}>
          Jojo&apos;s Bizarre Adventure, introducing Kujo Jotaro and his Stand, Star Platinum.
        </Text>
<TouchableOpacity onPress={() => router.push("/orders")} style={{ marginTop: 20, padding: 10, backgroundColor: "blue", borderRadius: 5, width: 100, alignItems: "center" }}>
  <Text style={{ color: "white" }}>Orders</Text>
</TouchableOpacity> 
      </View>
    </ScrollView>
     </SafeAreaView>
  </SafeAreaProvider> 
  );    
}

