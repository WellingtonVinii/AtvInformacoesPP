import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

class PontosTuristicos extends React.Component {
  render() {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Principais Pontos Turísticos de Presidente Prudente</Text>

        <View style={styles.pointContainer}>
          <Text style={styles.pointTitle}>Parque do Povo</Text>
          <Image
            style={styles.image}
            source={{ uri: 'https://www.imparcial.com.br/assets/images/galeria/1757545315.jpg' }}
          />
          <Text style={styles.description}>
            O Parque do Povo é um dos principais pontos turísticos de Presidente Prudente. Com amplas áreas verdes, 
            trilhas para caminhadas, espaços para piqueniques e lagos, o parque oferece um ambiente tranquilo e agradável 
            para todas as idades, ideal para a prática de atividades físicas e momentos de lazer em contato com a natureza.
          </Text>
        </View>

        <View style={styles.pointContainer}>
          <Text style={styles.pointTitle}>Catedral de Presidente Prudente</Text>
          <Image
            style={styles.image}
            source={{ uri: 'https://www.imparcial.com.br/assets/images/galeria/1744919647.jpg' }}
          />
          <Text style={styles.description}>
            A Catedral de Presidente Prudente, dedicada a Nossa Senhora da Paz, é uma importante construção religiosa
            da cidade. Com uma arquitetura imponente e belos vitrais, a catedral é um ponto de referência para moradores
            e turistas. Seu interior é acolhedor e oferece um ambiente de espiritualidade e paz.
          </Text>
        </View>

        <View style={styles.pointContainer}>
          <Text style={styles.pointTitle}>Museu e Arquivo Histórico Municipal</Text>
          <Image
            style={styles.image}
            source={{ uri: 'https://s2-g1.glbimg.com/8NulZPa9NyH2e9XDjZs8Imsxe2g=/0x0:4608x2184/1008x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/K/d/XEiCvkRBuJPVKxNgcQag/20210901-095713.jpg' }}
          />
          <Text style={styles.description}>
            O Museu e Arquivo Histórico Municipal oferece aos visitantes uma imersão na história de Presidente Prudente,
            com exposições de artefatos antigos, fotos históricas e objetos que marcaram a cidade ao longo dos anos.
            É um ótimo local para quem deseja conhecer mais sobre a trajetória de formação da cidade.
          </Text>
        </View>

        <View style={styles.pointContainer}>
          <Text style={styles.pointTitle}>Shopping Prudente</Text>
          <Image
            style={styles.image}
            source={{ uri: 'https://www.imparcial.com.br/assets/images/galeria/1690287062.jpg' }}
          />
          <Text style={styles.description}>
            O Shopping Prudente é um centro comercial moderno que oferece uma vasta gama de lojas, praças de alimentação,
            opções de entretenimento e cinemas. Além disso, o shopping conta com eventos culturais e sociais durante todo
            o ano, tornando-se um ótimo local para passeios em família e amigos.
          </Text>
        </View>

        <View style={styles.pointContainer}>
          <Text style={styles.pointTitle}>Teatro Paulo Roberto Lisboa</Text>
          <Image
            style={styles.image}
            source={{ uri: 'https://www.imparcial.com.br/share/assets/images/galeria/1723495410.jpg?v=13012021' }}
          />
          <Text style={styles.description}>
            O Teatro Paulo Roberto Lisboa é um dos maiores espaços culturais de Presidente Prudente, sediando diversas
            apresentações de teatro, dança, música e eventos culturais. Com excelente acústica e capacidade para grandes
            públicos, o teatro é uma referência para quem busca cultura e entretenimento na cidade.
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
  pointContainer: {
    marginBottom: 20,
  },
  pointTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    marginBottom: 10,
  },
});

export default PontosTuristicos;