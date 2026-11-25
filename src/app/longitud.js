import { StyleSheet, View, Text } from "react-native";
import EntradaNumero from "../componentes/EntradaNumero";
import { useState } from "react";
import SelectorUnidad from "../componentes/SelectorUnidad";
import ListaConversiones from "../componentes/ListaConversiones";

export default function PantallaLongitud() {
  const [cantidad, setCantidad] = useState('');
  const [unidadOrigen, setUnidadOrigen] = useState('m');

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>Introduce una cantidad:</Text>
      <View style={estilos.filaEntrada} >
        <EntradaNumero
          valor={cantidad}
          alCambiar={setCantidad} />
        <SelectorUnidad
          unidades={UNIDADES_LONGITUD}
          valor={unidadOrigen}
          alSeleccionar={setUnidadOrigen} />
      </View>
      <ListaConversiones
        secciones={UNIDADES_LONGITUD}
        cantidad={cantidad}
        unidadOrigen={unidadOrigen} />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    gap: 12,
    alignItems: 'center',
    padding: 20
  },
  etiqueta: {
    fontSize: 16,
  },
  filaEntrada: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10
  }
});

const UNIDADES_LONGITUD = [
  {
    titulo: 'Sistema métrico decimal',
    data: [
      { simbolo: 'km', nombre: 'Kilómetro', factor: 1000 },
      { simbolo: 'm', nombre: 'Metro', factor: 1 },
      { simbolo: 'cm', nombre: 'Centímetro', factor: 0.01 },
      { simbolo: 'mm', nombre: 'Milímetro', factor: 0.001 },
    ],
  },
  {
    titulo: 'Sistema imperial',
    data: [
      { simbolo: 'mi', nombre: 'Milla', factor: 1609.344 },
      { simbolo: 'yd', nombre: 'Yarda', factor: 0.9144 },
      { simbolo: 'ft', nombre: 'Pie', factor: 0.3048 },
      { simbolo: 'in', nombre: 'Pulgada', factor: 0.0254 },
    ],
  },
];