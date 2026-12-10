import { Tabs } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

/**
 * Devuelve un renderizador de icono para una pestaña que alterna entre
 * la variante rellena (enfocada) y la variante `-outline`.
 */
function crearIconoTab(nombre) {
  return function IconoTab({ color, size, focused }) {
    return (
      <Ionicons
        name={focused ? nombre : `${nombre}-outline`}
        size={size}
        color={color}
      />
    );
  };
}

export default function DisposicionPrincipal() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#007AFF" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Bienvenida',
          tabBarIcon: crearIconoTab('home'),
        }}
      />
      <Tabs.Screen
        name="longitud"
        options={{
          title: 'Longitud',
          tabBarIcon: crearIconoTab('resize'),
        }}
      />
      <Tabs.Screen
        name="peso"
        options={{
          title: 'Peso',
          tabBarIcon: crearIconoTab('scale'),
        }}
      />
    </Tabs>
  );
}