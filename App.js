import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { FavoritesProvider } from './src/contexts/FavoritesContext';

/**
 * Componente raiz da aplicação.
 * Ele envolve todo o app com os "Providers" necessários:
 * - SafeAreaProvider: Para lidar com áreas seguras (notches, etc.)
 * - FavoritesProvider: Para gerenciar o estado global dos favoritos.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <StatusBar style="light" backgroundColor="#18181b" />
        <AppNavigator />
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}