import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { FontAwesome5 } from '@expo/vector-icons';

import { SavedProvider } from './SavedContext';
import { colors, fonts } from './theme';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// Bütün üst başlıklar aynı görünsün: koyu deniz rengi, beyaz yazı
const headerOptions = {
  headerStyle: { backgroundColor: colors.ink },
  headerTintColor: '#fff',
  headerTitleStyle: { fontFamily: fonts.serif },
  headerShadowVisible: false,
};

// 1) ALT SEKMELER: Liste ve Kaydedilenler
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.amber,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.line },
        tabBarLabelStyle: { fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome5 name="list-ul" color={color} size={size - 4} />,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <FontAwesome5 name="bookmark" solid={focused} color={color} size={size - 4} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// 2) HAMBURGER MENÜNÜN İÇİ: üstte uygulama adı, altında menü maddeleri
function DrawerMenu(props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      <View style={styles.drawerHero}>
        <FontAwesome5 name="water" size={22} color={colors.amber} />
        <Text style={styles.drawerTitle}>Karadeniz{'\n'}Rehberi</Text>
        <Text style={styles.drawerSub}>Kıyıdan yaylaya, il il.</Text>
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

// 3) HAMBURGER MENÜ (Drawer): Keşfet (sekmeler) ve Hakkında
function Home() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerMenu {...props} />}
      screenOptions={{
        ...headerOptions,
        drawerStyle: { backgroundColor: colors.paper },
        drawerActiveTintColor: colors.amber,
        drawerActiveBackgroundColor: colors.amberSoft,
        drawerInactiveTintColor: colors.text,
        drawerLabelStyle: { fontSize: 15, fontWeight: '600' },
        drawerItemStyle: { marginHorizontal: 12, borderRadius: 14 },
      }}
    >
      <Drawer.Screen
        name="Keşfet"
        component={Tabs}
        options={{
          title: 'Karadeniz Rehberi',
          drawerLabel: 'Keşfet',
          drawerIcon: ({ color, size }) => <FontAwesome5 name="compass" color={color} size={size - 4} />,
        }}
      />
      <Drawer.Screen
        name="Hakkında"
        component={AboutScreen}
        options={{
          drawerIcon: ({ color, size }) => <FontAwesome5 name="info-circle" color={color} size={size - 4} />,
        }}
      />
    </Drawer.Navigator>
  );
}

// 4) EN DIŞ KATMAN (Stack): Ana ekranlar + üstünde açılan Detay
export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <SavedProvider>
          <NavigationContainer>
            <StatusBar barStyle="light-content" />
            <Stack.Navigator screenOptions={headerOptions}>
              <Stack.Screen name="Ana" component={Home} options={{ headerShown: false }} />
              <Stack.Screen name="Detay" component={DetailScreen} options={{ title: 'İl kartı' }} />
            </Stack.Navigator>
          </NavigationContainer>
        </SavedProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  drawerContent: {
    paddingTop: 0,
  },
  drawerHero: {
    gap: 8,
    marginBottom: 12,
    paddingHorizontal: 22,
    paddingTop: 64,
    paddingBottom: 28,
    backgroundColor: colors.ink,
  },
  drawerTitle: {
    fontFamily: fonts.serif,
    fontSize: 28,
    lineHeight: 34,
    color: '#fff',
  },
  drawerSub: {
    fontSize: 13,
    color: colors.fog,
  },
});
