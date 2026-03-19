import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HistoriaPP from './components/Historia';
import PontosTuristicos from './components/PontosTuristicos';
import InformacoesGerais from './components/Informacoes';
import ContatosUteis from './components/Contatos';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="História"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'História') {
              iconName = 'ios-book';
            } else if (route.name === 'Pontos Turísticos') {
              iconName = 'ios-map';
            } else if (route.name === 'Informações Gerais') {
              iconName = 'ios-information-circle';
            } else if (route.name === 'Contatos Úteis') {
              iconName = 'ios-call';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarLabelStyle: {
            fontSize: 14,
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen name="História" component={HistoriaPP} />
        <Tab.Screen name="Pontos Turísticos" component={PontosTuristicos} />
        <Tab.Screen name="Informações Gerais" component={InformacoesGerais} />
        <Tab.Screen name="Contatos Úteis" component={ContatosUteis} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

