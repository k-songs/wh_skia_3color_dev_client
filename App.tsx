import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useWindowDimensions, View, Text, TouchableOpacity } from "react-native";
import { Canvas, LinearGradient, Rect, vec } from "@shopify/react-native-skia";
import { ThemeProvider, useTheme, colorThemes } from "./context/ThemeContext";

const Tab = createBottomTabNavigator();

// 동적 배경 컴포넌트
export const BackgroundCanvas = ({ children }: { children: React.ReactNode }) => {
  const { width, height } = useWindowDimensions();
  const { theme } = useTheme();
  const colors = colorThemes[theme];

  return (
    <>
      <Canvas style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={colors}
          />
        </Rect>
      </Canvas>
      {children}
    </>
  );
};

// 각 화면 컴포넌트
const HomeScreen = () => (
  <BackgroundCanvas>
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, color: "white", fontWeight: "bold" }}>
        홈 화면11
      </Text>
    </View>
  </BackgroundCanvas>
);

const WeatherScreen = () => (
  <BackgroundCanvas>
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, color: "white", fontWeight: "bold" }}>
        날씨 화면
      </Text>
    </View>
  </BackgroundCanvas>
);

const SettingsScreen = () => {
  const { theme, setTheme } = useTheme();
  
  return (
    <BackgroundCanvas>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
        <Text style={{ fontSize: 24, color: "white", fontWeight: "bold", marginBottom: 30 }}>
          색상 테마 선택
        </Text>
        
        <TouchableOpacity
          style={{
            backgroundColor: theme === 'pink' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            padding: 15,
            borderRadius: 10,
            marginBottom: 10,
            width: '80%',
            borderWidth: theme === 'pink' ? 2 : 0,
            borderColor: 'white',
          }}
          onPress={() => setTheme('pink')}
        >
          <Text style={{ color: 'white', fontSize: 18, textAlign: 'center' }}>🌸 핑크 테마</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={{
            backgroundColor: theme === 'blue' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            padding: 15,
            borderRadius: 10,
            marginBottom: 10,
            width: '80%',
            borderWidth: theme === 'blue' ? 2 : 0,
            borderColor: 'white',
          }}
          onPress={() => setTheme('blue')}
        >
          <Text style={{ color: 'white', fontSize: 18, textAlign: 'center' }}>💙 블루 테마</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={{
            backgroundColor: theme === 'sunset' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            padding: 15,
            borderRadius: 10,
            width: '80%',
            borderWidth: theme === 'sunset' ? 2 : 0,
            borderColor: 'white',
          }}
          onPress={() => setTheme('sunset')}
        >
          <Text style={{ color: 'white', fontSize: 18, textAlign: 'center' }}>🌅 석양 테마</Text>
        </TouchableOpacity>
      </View>
    </BackgroundCanvas>
  );
};

export default function App() {
  return (
    <ThemeProvider>
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: "rgba(0,0,0,0.8)", // 반투명 탭바
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarActiveTintColor: "white",
          tabBarInactiveTintColor: "rgba(255,255,255,0.6)",
          headerShown: false,
        }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Weather" component={WeatherScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
    </ThemeProvider>
  );
}
