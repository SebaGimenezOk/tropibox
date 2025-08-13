// src/screens/ContactoScreen.js
import React from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';

export default function ContactoScreen() {
  const [nombre, setNombre] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [mensaje, setMensaje] = React.useState('');

  const enviarFormulario = () => {
    // Por ahora solo alertamos los datos ingresados
    Alert.alert('Formulario enviado', `Nombre: ${nombre}\nEmail: ${email}\nMensaje: ${mensaje}`);
    // Aquí puede integrar envío real (API, email, etc)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contacto</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Mensaje"
        value={mensaje}
        multiline
        numberOfLines={4}
        onChangeText={setMensaje}
      />
      <Button title="Enviar" onPress={enviarFormulario} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding: 20,
    backgroundColor: '#111',
  },
  titulo: {
    fontSize: 24,
    color: '#f08a5d',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#222',
    color: '#fff',
    marginBottom: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
  },
  textArea: {
    height: 100,
  },
});
