import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import React, { useState } from 'react';

export default function GuardarScreen() {
  const [placa, setPlaca] = useState('');
  const [marca, setMarca] = useState('');
  const [precio, setPrecio] = useState(0);
  const [color, setColor] = useState('');

  const handleGuardar = () => {
    // Validación básica
    if (!placa || !marca || !precio || !color) {
      Alert.alert('Error', 'Por favor complete todos los campos.');
      return;
    }

    // Aquí normalmente guardarías los datos (API, base de datos, etc.)
    Alert.alert('Éxito', 'Datos guardados correctamente.');
    // Opcional: limpiar los campos después de guardar
    setPlaca('');
    setMarca('');
    setColor('');
    setPrecio(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Guardar Vehículo</Text>

      <TextInput
        style={styles.input}
        placeholder="Placa"
        value={placa}
        onChangeText={setPlaca}
        autoCapitalize="characters"
      />

      <TextInput
        style={styles.input}
        placeholder="Marca"
        value={marca}
        onChangeText={setMarca}
      />

      <TextInput
        style={styles.input}
        placeholder="Precio"
        value={precio.toString()}
        onChangeText={(text) => setPrecio(+text)} // Solo números
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Color"
        value={color}
        onChangeText={setColor}
      />

      <View style={styles.buttonContainer}>
        <Button title="Guardar" onPress={handleGuardar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent:'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    marginTop: 20,
    marginHorizontal: 30,
  },
});