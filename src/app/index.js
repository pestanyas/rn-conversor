import { View, StyleSheet, Text } from "react-native";

export default function PantallaBienvenida() {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Conversor de unidades</Text>
      <Text>Usa las pestañas de abajo para elegir longitud o peso</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 10
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold'
  }
});