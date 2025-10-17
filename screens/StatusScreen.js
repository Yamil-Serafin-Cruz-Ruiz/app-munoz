import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {
  CurrencyDollarIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
} from 'react-native-heroicons/outline';
import Header from '../components/Header';
import NavigationBar from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const StatusScreen = () => {
  const { theme } = useTheme();

  const ventasData = {
    transacciones: 0,
    unidades: 0,
  };

  const productosMovimiento = [
    { categoria: 'Aceites y Lubricantes:', producto: 'Aceite', unidades: '150 u' },
    { categoria: 'Partes Eléctricas:', producto: 'Calavera', unidades: '150 u' },
    { categoria: 'Afinaciones:', producto: 'Bujía', unidades: '87 u' },
  ];

  const productosBajoStock = [
    { producto: 'Aceite', stock: '30 u' },
    { producto: 'Bujías', stock: '30 u' },
    { producto: 'Balata', stock: '30 u' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Header userName="Jose Batafat" />

      <ScrollView style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          Panel de Gestión - Refaccionaria
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Resumen de ventas
        </Text>

        {/* Card 1: Registro de Ventas */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <CurrencyDollarIcon size={32} color="#fff" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Registro de Ventas
              </Text>
              <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>
                Hoy
              </Text>
            </View>
          </View>

          <View style={styles.cardContent}>
            <View style={styles.dataRow}>
              <Text style={[styles.dataLabel, { color: theme.text }]}>
                Transacciones:
              </Text>
              <Text style={[styles.dataValue, { color: theme.text }]}>
                {ventasData.transacciones}
              </Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={[styles.dataLabel, { color: theme.text }]}>
                Unidades:
              </Text>
              <Text style={[styles.dataValue, { color: theme.text }]}>
                {ventasData.unidades}
              </Text>
            </View>
          </View>
        </View>

        {/* Card 2: Productos con Mayor Movimiento */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconContainer, styles.iconGreen]}>
              <ChartBarIcon size={32} color="#fff" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Productos con Mayor Movimiento
              </Text>
              <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>
                Por Categoría
              </Text>
            </View>
          </View>

          <View style={styles.cardContent}>
            {productosMovimiento.map((item, index) => (
              <View key={index} style={styles.dataRow}>
                <Text style={[styles.dataLabel, { color: theme.text }]}>
                  {item.categoria}
                </Text>
                <View style={styles.productInfo}>
                  <Text style={[styles.productName, { color: theme.text }]}>
                    {item.producto}
                  </Text>
                  <Text style={[styles.dataValue, { color: theme.text }]}>
                    {item.unidades}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Card 3: Productos Bajos de Stock */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconContainer, styles.iconRed]}>
              <ExclamationTriangleIcon size={32} color="#fff" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Productos Bajos de Stock
              </Text>
              <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>
                Necesitan reabastecimiento
              </Text>
            </View>
          </View>

          <View style={styles.cardContent}>
            {productosBajoStock.map((item, index) => (
              <View key={index} style={styles.stockRow}>
                <View style={styles.stockInfo}>
                  <Text style={[styles.stockLabel, { color: theme.text }]}>
                    Producto:
                  </Text>
                  <Text style={[styles.stockLabel, { color: theme.text }]}>
                    Stock:
                  </Text>
                </View>
                <View style={styles.stockValues}>
                  <Text style={[styles.stockValue, { color: theme.text }]}>
                    {item.producto}
                  </Text>
                  <Text style={[styles.stockValue, { color: theme.text }]}>
                    {item.stock}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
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
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    marginBottom: 20,
    borderRadius: 16,
    padding: 16,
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
    marginBottom: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconGreen: {
    backgroundColor: '#22c55e',
  },
  iconRed: {
    backgroundColor: '#ef4444',
  },
  headerTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 12,
  },
  cardContent: {
    gap: 12,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  dataLabel: {
    fontSize: 14,
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  productInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  productName: {
    fontSize: 14,
  },
  stockRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  stockInfo: {
    gap: 4,
  },
  stockValues: {
    alignItems: 'flex-end',
    gap: 4,
  },
  stockLabel: {
    fontSize: 14,
  },
  stockValue: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default StatusScreen;