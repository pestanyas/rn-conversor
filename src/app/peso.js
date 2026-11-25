import { StyleSheet, View, Text } from "react-native";
import EntradaNumero from "../componentes/EntradaNumero";
import { useState } from "react";
import SelectorUnidad from "../componentes/SelectorUnidad";
import ListaConversiones from "../componentes/ListaConversiones";

export default function PantallaPeso() {
  const [cantidad, setCantidad] = useState('');
  const [unidadOrigen, setUnidadOrigen] = useState('g');

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>Introduce una cantidad:</Text>
      <View style={estilos.filaEntrada} >
        <EntradaNumero
          valor={cantidad}
          alCambiar={setCantidad} />
        <SelectorUnidad
          unidades={UNIDADES_PESO}
          valor={unidadOrigen}
          alSeleccionar={setUnidadOrigen} />
      </View>
      <ListaConversiones
        secciones={UNIDADES_PESO}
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

const UNIDADES_PESO = [
  {
    titulo: 'Sistema métrico decimal',
    data: [
      { simbolo: 't', nombre: 'Tonelada', factor: 1e+6 },
      { simbolo: 'kg', nombre: 'Kilogramo', factor: 1000 },
      { simbolo: 'g', nombre: 'Gramo', factor: 1 },
      { simbolo: 'mg', nombre: 'Miligramo', factor: 0.001 },
    ],
  },
  {
    titulo: 'Sistema imperial',
    data: [
      { simbolo: 'lb', nombre: 'Libra', factor: 453.592 },
      { simbolo: 'oz', nombre: 'Onza', factor: 28.3495 },
    ],
  },
];