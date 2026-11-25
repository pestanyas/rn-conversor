import { SectionList, StyleSheet, Text, View } from "react-native";

export default function ListaConversiones({ secciones, cantidad, unidadOrigen }) {
  let origen;
  for (const seccion of secciones) {
    const encontrada = seccion.data.find((u) => u.simbolo === unidadOrigen);
    if (encontrada) {
      origen = encontrada;
    }
  }

  function calcularConversion(item) {
    if (cantidad === '' || !origen) {
      return '-';
    }

    const numero = Number(cantidad);
    const enBase = numero * origen.factor;
    const resultado = enBase / item.factor;

    return Number(resultado.toPrecision(6));
  }

  return (
    <SectionList
      style={estilos.lista}
      sections={secciones}
      keyExtractor={(item) => item.simbolo}
      renderSectionHeader={({ section }) => (
        <Text style={estilos.cabecera}>{section.titulo}</Text>
      )}
      renderItem={({ item }) => (
        <View style={estilos.fila}>
          <Text style={estilos.nombre}>
            {item.nombre} ({item.simbolo})
          </Text>
          <Text style={estilos.resultado}>{calcularConversion(item)} {item.simbolo}</Text>
        </View>
      )}
    />
  );
}

const estilos = StyleSheet.create({
  lista: {
    width: '100%'
  },
  cabecera: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    backgroundColor: '#f3f4f6',
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 12,
    borderRadius: 6,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  nombre: {
    fontSize: 14,
  },
  resultado: {
    fontSize: 14,
    fontWeight: '600',
  },
});