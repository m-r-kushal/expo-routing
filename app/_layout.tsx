import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack screenOptions={{
    headerStyle: { backgroundColor: '#f4511e' },
    headerTintColor: '#fff',
    headerTitleStyle: { fontWeight: 'bold'},
    headerTitleAlign: 'center',
  }} >
    <Stack.Screen  name="index" options={{ title: "Home Page" }}  singular={true} />
    <Stack.Screen name="page2" options={{ title: "Page 2" }} />
    <Stack.Screen name="page3" options={{ title: "Page 3" }} />
  </Stack>
}
