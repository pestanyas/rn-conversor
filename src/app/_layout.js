import { Tabs } from "expo-router";

export default function DisposicionPrincipal() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Bienvenida' }} />
      <Tabs.Screen name="longitud" options={{ title: 'Longitud' }} />
      <Tabs.Screen name="peso" options={{ title: 'Peso' }} />
    </Tabs>
  );
}