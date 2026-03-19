import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

class InformacoesGerais extends React.Component {
  render() {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Informações Gerais sobre Presidente Prudente</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>População</Text>
          <Text style={styles.description}>
            Presidente Prudente, de acordo com o último censo do IBGE, possui uma população de aproximadamente 220.000
            habitantes. A cidade é um importante polo urbano da região oeste do estado de São Paulo e tem se destacado
            pelo crescimento populacional constante devido à sua qualidade de vida e infraestrutura.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Geografia</Text>
          <Text style={styles.description}>
            A cidade está localizada no interior do estado de São Paulo, a cerca de 558 km da capital paulista. Seu
            território é caracterizado por um relevo predominantemente plano, com pequenas ondulações em algumas áreas.
            A cidade é atravessada por rios como o Rio do Peixe, e possui uma vegetação típica de cerrado e áreas de
            pastagem.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Clima</Text>
          <Text style={styles.description}>
            Presidente Prudente apresenta um clima tropical, com duas estações bem definidas: uma seca no inverno e
            chuvosa no verão. As temperaturas médias variam entre 22°C e 30°C ao longo do ano, sendo o mês mais quente
            janeiro e o mais frio junho. A cidade também sofre com a ocorrência de estiagens durante os meses de seca.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Economia</Text>
          <Text style={styles.description}>
            A economia de Presidente Prudente é bastante diversificada, com destaque para a agricultura, pecuária e o
            comércio. A cidade é um dos maiores polos produtores de grãos, como soja e milho, e possui uma forte
            atividade agrícola. Além disso, o setor de serviços tem apresentado crescimento expressivo, com o comércio
            local sendo um dos principais motores da economia.
          </Text>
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
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});

export default InformacoesGerais;