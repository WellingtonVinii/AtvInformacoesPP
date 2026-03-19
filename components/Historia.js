import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

class HistoriaPP extends React.Component {
  render() {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Históra de Presidente Prudente</Text>

        <Text style={styles.paragraph}>
          Presidente Prudente é uma cidade localizada no interior do estado de São Paulo, Brasil. Fundada
          oficialmente em 14 de fevereiro de 1917, ela tem uma rica história que remonta ao final do século
          XIX, quando era uma pequena povoação chamada 'Vila da Estação'. Sua formação está intimamente
          relacionada à expansão da ferrovia e à chegada de colonizadores imigrantes, principalmente italianos,
          que contribuíram para o desenvolvimento econômico e cultural da cidade.
        </Text>

        <Image
          style={styles.image}
          source={{ uri: 'https://conteudo.solutudo.com.br/wp-content/uploads/2022/04/1577103724.jpg' }}
        />

        <Text style={styles.paragraph}>
          A cidade recebeu o nome em homenagem ao Presidente Rodrigues Alves, e desde a sua fundação,
          Presidente Prudente se destacou como um importante centro comercial, agrícola e cultural.
          A cidade também foi influenciada pelo ciclo do café, que trouxe grande riqueza para a região.
        </Text>

        <Text style={styles.subTitle}>Figuras Importantes</Text>

        <Text style={styles.paragraph}>
          Entre as figuras importantes de Presidente Prudente, destacam-se o próprio fundador, Dr. José
          Bonifácio, que foi responsável por um grande impulso na infraestrutura da cidade, além de políticos,
          empresários e lideranças locais que ajudaram no crescimento e no desenvolvimento de Presidente Prudente
          ao longo dos anos.
        </Text>

        <Image
          style={styles.image}
          source={{ uri: 'https://www.diariodeprudente.com/wp-content/uploads/2023/03/presidente-prudente-003.jpg' }}
        />

        <Text style={styles.paragraph}>
          Nos anos seguintes, a cidade continuou a prosperar, tornando-se um polo comercial e agrícola do estado.
          A cidade também ganhou destaque na área de educação e cultura, com o surgimento de diversas escolas,
          universidades e centros culturais que ajudaram a moldar a identidade de Presidente Prudente como uma
          cidade acolhedora e progressista.
        </Text>

        <Text style={styles.subTitle}>Principais Eventos Históricos</Text>

        <Text style={styles.paragraph}>
          Entre os principais eventos históricos, podemos citar a construção da ferrovia, que foi fundamental
          para o crescimento da cidade. A chegada da estrada de ferro Paulista foi decisiva para que a cidade
          se tornasse um importante centro regional de comércio e transporte.
        </Text>

        <Image
          style={styles.image}
          source={{ uri: 'https://s2-g1.glbimg.com/Tawv96D9WthZFA7BcZlOfiW_1DU=/0x0:500x330/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2020/R/l/fsawewRHiY3JjuDSNutQ/386244-3100577852981-760488810-n.jpg' }}
        />

        <Text style={styles.paragraph}>
          Outro marco importante foi a chegada da eletricidade à cidade, que ajudou a modernizar as infraestruturas
          urbanas, e a criação do município, com a instalação de sua primeira administração, que permitiu um
          desenvolvimento mais planejado e estruturado para os anos seguintes.
        </Text>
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
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    marginVertical: 10,
    resizeMode: 'cover',
  },
});

export default HistoriaPP;