import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function EditarScreen() {
 const [placa, setPlaca] = useState('');
  const [marca, setMarca] = useState('');
  const [precio, setPrecio] = useState(0);
  const [color, setColor] = useState('');



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Vehículo</Text>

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
        <Button title="Editar" color={ 'green' } />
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