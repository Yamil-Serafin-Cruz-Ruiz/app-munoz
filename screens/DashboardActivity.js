import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {
  UserIcon,
  LockClosedIcon,
  ExclamationCircleIcon,
  ArrowRightOnRectangleIcon,
} from 'react-native-heroicons/outline';
import Header from '../components/Header';
import NavigationBar from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const DashboardActivity = () => {
  const { theme } = useTheme();

  const adminCards = [
    {
      id: 1,
      title: 'Usuarios Recientes',
      Icon: UserIcon,
      message: 'No hay usuarios recientes',
    },
    {
      id: 2,
      title: 'Usuarios Bloqueados',
      Icon: LockClosedIcon,
      message: 'No hay usuarios recientes',
    },
    {
      id: 3,
      title: 'Intentos Fallidos',
      Icon: ExclamationCircleIcon,
      message: 'No hay usuarios recientes',
    },
    {
      id: 4,
      title: 'Inicios de Sesión',
      Icon: ArrowRightOnRectangleIcon,
      message: 'No hay usuarios recientes',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Header userName="Jose Batafat" />

      <ScrollView style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          Panel de Administración
        </Text>

        {adminCards.map((card) => (
          <View
            key={card.id}
            style={[styles.card, { backgroundColor: theme.cardBackground }]}
          >
            <View style={[styles.cardHeader, { backgroundColor: theme.cardHeader }]}>
              <card.Icon size={24} color={theme.text} />
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                {card.title}
              </Text>
            </View>

            <View style={[styles.cardContent, { backgroundColor: theme.cardContent }]}>
              <Text style={[styles.cardMessage, { color: theme.textSecondary }]}>
                {card.message}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <NavigationBar activeTab="Dashboard" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  card: {
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  cardContent: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  cardMessage: {
    fontSize: 14,
  },
});

export default DashboardActivity;