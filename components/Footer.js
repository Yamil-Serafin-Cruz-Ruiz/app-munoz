import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  TagIcon,
  ChartBarIcon,
  Squares2X2Icon,
  UserIcon,
} from 'react-native-heroicons/outline';
import { useTheme } from '../context/ThemeContext';

const NavigationBar = ({ state, navigation }) => {
  const { theme } = useTheme();

  // Validación para evitar el error
  if (!state || !state.routes) {
    return null;
  }

  const tabs = [
    { name: 'Productos', Icon: TagIcon },
    { name: 'Estadísticas', Icon: ChartBarIcon },
    { name: 'Dashboard', Icon: Squares2X2Icon },
    { name: 'Usuarios', Icon: UserIcon },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.footerBackground }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = tabs.find(t => t.name === route.name);

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (!tab) return null;

        return (
          <TouchableOpacity
            key={route.key}
            style={[
              styles.tab,
              isFocused && styles.activeTab,
            ]}
            onPress={onPress}
          >
            <tab.Icon
              size={24}
              color={isFocused ? '#000' : '#fff'}
            />
            <Text
              style={[
                styles.tabText,
                isFocused && styles.activeTabText,
              ]}
            >
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 5,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeTab: {
    backgroundColor: '#f4c430',
    borderRadius: 8,
  },
  tabText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
    marginTop: 4,
  },
  activeTabText: {
    color: '#000',
  },
});

export default NavigationBar;