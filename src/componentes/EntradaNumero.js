import { useState } from "react";
import { StyleSheet, TextInput, Text, View } from "react-native";

export default function EntradaNumero({ valor, alCambiar, textoAyuda = '-' }) {
  const [error, setError] = useState('');

  function manejarCambio(texto) {
    const esValido = texto === '' || /^\d+\.?\d*$/.test(texto);
    if (esValido) {
      setError('');
      alCambiar(texto);
    } else {
      setError('Error. Introduce un carácter válido');
    }
  }

  return (
    <View style={estilos.contenedor} >
      <TextInput
        style={[estilos.campo, error && estilos.campoError]}
        value={valor}
        onChangeText={manejarCambio}
        placeholder={textoAyuda}
        keyboardType="decimal-pad" />
      {error ? <Text style={estilos.textoError}>{error}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: 4
  },
  campo: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 20,
    minWidth: 140,
    backgroundColor: '#fff'
  },
  campoError: {
    borderColor: '#dc2626'
  },
  textoError: {
    color: '#dc2626',
    fontSize: 12
  }
});