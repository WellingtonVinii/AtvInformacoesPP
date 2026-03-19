import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

class ContatosUteis extends React.Component {
  render() {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Contatos Úteis em Presidente Prudente</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Números de Emergência</Text>
          <Text style={styles.contact}>- Corpo de Bombeiros: 193</Text>
          <Text style={styles.contact}>- Polícia Militar: 190</Text>
          <Text style={styles.contact}>- SAMU: 192</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hospitais</Text>
          <Text style={styles.contact}>- Hospital Regional: (18) 3229-1500</Text>
          <Text style={styles.contact}>- Hospital Unimed: (18) 3311-5003</Text>
          <Text style={styles.contact}>- Hospital São Lucas: (18) 3334-8484</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delegacias</Text>
          <Text style={styles.contact}>- Delegacia de Polícia Civil: (18) 3903-0313</Text>
          <Text style={styles.contact}>- Delegacia de Defesa da Mulher: (18) 3908-7660</Text>
          <Text style={styles.contact}>- Delegacia de Trânsito: (18) 3221-8424</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transporte Público</Text>
          <Text style={styles.contact}>- Informações de Linhas: (18) 3908-7011</Text>
          <Text style={styles.contact}>- Central de Atendimento ao Cliente: 0800 460 0800</Text>
          <Text style={styles.contact}>- Aplicativo de Transporte (Uber ou 99): Baixe na Play Store ou App Store</Text>
        </View>

      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  contact: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 5,
  },
});

export default ContatosUteis;