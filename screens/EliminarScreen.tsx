import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function EliminarScreen() {
  const [placa, setPlaca] = useState('');

 
   return (
     <View style={styles.container}>
       <Text style={styles.title}>Eliminar Vehículo</Text>
 
       <TextInput
         style={styles.input}
         placeholder="Placa"
         value={placa}
         onChangeText={setPlaca}
         autoCapitalize="characters"
       />
 
      
 
       <View style={styles.buttonContainer}>
         <Button title="Eliminar" color={'red'} />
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