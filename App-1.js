import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {

  // Quantidade de copos
  const [copos, setCopos] = useState(0);

  // Carregar valor salvo quando app abrir
  useEffect(() => {
    carregarDados();
  }, []);

  // Função para carregar dados
  async function carregarDados() {
    try {
      const valorSalvo = await AsyncStorage.getItem('copos');

      if (valorSalvo !== null) {
        setCopos(parseInt(valorSalvo));
      }
    } catch (erro) {
      console.log('Erro ao carregar dados');
    }
  }

  // Adicionar copo
  async function adicionarCopo() {
    try {
      const novoValor = copos + 1;

      setCopos(novoValor);

      await AsyncStorage.setItem(
        'copos',
        novoValor.toString()
      );
    } catch (erro) {
      console.log('Erro ao salvar');
    }
  }

  // Resetar contador
  async function resetar() {
    try {
      setCopos(0);

      await AsyncStorage.setItem('copos', '0');
    } catch (erro) {
      console.log('Erro ao resetar');
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        💧 Controle de Água
      </Text>

      <Text style={styles.contador}>
        {copos} copos hoje
      </Text>

      <View style={styles.botao}>
        <Button
          title="+1 copo"
          onPress={adicionarCopo}
        />
      </View>

      <View style={styles.botao}>
        <Button
          title="Resetar"
          onPress={resetar}
          color="red"
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#dff6ff'
  },

  titulo: {
    fontSize: 30,
    marginBottom: 30,
    fontWeight: 'bold'
  },

  contador: {
    fontSize: 26,
    marginBottom: 30
  },

  botao: {
    width: 200,
    marginBottom: 15
  }

});