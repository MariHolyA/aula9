import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
  TextInput,
  ScrollView,
  FlatList,
  Image
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {

  const [copos, setCopos] = useState(0);

  const [meta, setMeta] = useState('8');

  const [historico, setHistorico] = useState([]);

  // Carregar dados ao abrir app
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {

    try {

      const coposSalvos =
        await AsyncStorage.getItem('copos');

      const metaSalva =
        await AsyncStorage.getItem('meta');

      if (coposSalvos !== null) {
        setCopos(parseInt(coposSalvos));
      }

      if (metaSalva !== null) {
        setMeta(metaSalva);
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

      // Atualizar histórico
      const novoHistorico = [
        {
          id: Date.now().toString(),
          texto: `+1 copo (${novoValor} total)`
        },
        ...historico
      ];

      setHistorico(novoHistorico);

    } catch (erro) {
      console.log('Erro ao salvar');
    }
  }

  // Resetar contador
  async function resetar() {

    try {

      setCopos(0);

      await AsyncStorage.setItem('copos', '0');

      const novoHistorico = [
        {
          id: Date.now().toString(),
          texto: 'Contador resetado'
        },
        ...historico
      ];

      setHistorico(novoHistorico);

    } catch (erro) {
      console.log('Erro ao resetar');
    }
  }

  // Salvar meta
  async function salvarMeta() {

    try {

      await AsyncStorage.setItem(
        'meta',
        meta
      );

      alert('Meta salva!');

    } catch (erro) {
      console.log('Erro ao salvar meta');
    }
  }

  // Porcentagem da meta
  const porcentagem =
    Math.min((copos / parseInt(meta || 1)) * 100, 100);

  return (

    <ScrollView contentContainerStyle={styles.container}>

      {/* Logo */}
      <Image
        source={{
          uri:
            'https://cdn-icons-png.flaticon.com/512/728/728093.png'
        }}
        style={styles.logo}
      />

      {/* Título */}
      <Text style={styles.titulo}>
        HYDRA
      </Text>

      {/* Contador */}
      <Text style={styles.contador}>
        {copos} copos hoje
      </Text>

      {/* Barra de progresso */}
      <View style={styles.barraFundo}>

        <View
          style={[
            styles.barraProgresso,
            { width: `${porcentagem}%` }
          ]}
        />

      </View>

      <Text style={styles.porcentagem}>
        {Math.floor(porcentagem)}%
      </Text>

      {/* Meta */}
      <Text style={styles.label}>
        Meta diária
      </Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={meta}
        onChangeText={setMeta}
        placeholder="Digite sua meta"
      />

      <View style={styles.botao}>
        <Button
          title="Salvar Meta"
          onPress={salvarMeta}
        />
      </View>

      {/* Botões */}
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

      {/* Histórico */}
      <Text style={styles.historicoTitulo}>
        Histórico
      </Text>

      <FlatList
        data={historico}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.itemHistorico}>
            • {item.texto}
          </Text>
        )}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#dff6ff'
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 10
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0077b6',
    marginBottom: 20
  },

  contador: {
    fontSize: 28,
    marginBottom: 20
  },

  barraFundo: {
    width: '100%',
    height: 25,
    backgroundColor: '#ccc',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 10
  },

  barraProgresso: {
    height: '100%',
    backgroundColor: '#00b4d8'
  },

  porcentagem: {
    fontSize: 20,
    marginBottom: 20
  },

  label: {
    fontSize: 18,
    marginBottom: 10
  },

  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    marginBottom: 15
  },

  botao: {
    width: '80%',
    marginBottom: 15
  },

  historicoTitulo: {
    marginTop: 30,
    fontSize: 24,
    fontWeight: 'bold'
  },

  itemHistorico: {
    fontSize: 18,
    marginTop: 10
  }

});