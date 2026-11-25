import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function SelectorUnidad({ unidades, valor, alSeleccionar }) {
  const [abierto, setAbierto] = useState(false);

  let unidadActual;
  for (const seccion of unidades) {
    const encontrada = seccion.data.find((u) => u.simbolo === valor);
    if (encontrada) {
      unidadActual = encontrada;
    }
  }
  function elegirUnidad(simbolo) {
    alSeleccionar(simbolo);
    setAbierto(false);
  }

  return (
    <View>
      <Pressable
        style={estilos.boton} onPress={() => setAbierto(true)}>
        <Text style={estilos.textoBoton}>
          {unidadActual ? unidadActual.simbolo : valor} ▼
        </Text>
      </Pressable>

      <Modal
        visible={abierto}
        transparent
        animationType="fade"
        onRequestClose={() => setAbierto(false)}>
        <Pressable
          style={estilos.fondoModal}
          onPress={() => setAbierto(false)}>
          <View style={estilos.listaContenedor}>
            <ScrollView>
              {unidades.map((seccion) => (
                <View key={seccion.titulo}>
                  <Text style={estilos.tituloSeccion}>{seccion.titulo}</Text>
                  {seccion.data.map((unidad) => {
                    const estaSeleccionada = unidad.simbolo === valor;
                    return (
                      <Pressable
                        key={unidad.simbolo}
                        style={[estilos.opcion, estaSeleccionada && estilos.opcionActiva]}
                        onPress={() => elegirUnidad(unidad.simbolo)}>
                        <Text style={estilos.textoOpcion}>
                          {unidad.nombre} ({unidad.simbolo})
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  boton: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
  },
  textoBoton: {
    fontSize: 16,
    fontWeight: '600',
  },
  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 24,
  },
  listaContenedor: {
    backgroundColor: '#fff',
    borderRadius: 12,
    maxHeight: '60%',
    paddingVertical: 8,
  },
  opcion: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  opcionActiva: {
    backgroundColor: '#e5e7eb',
  },
  tituloSeccion: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#666',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 4
  },
  textoOpcion: {
    fontSize: 16,
  },
});