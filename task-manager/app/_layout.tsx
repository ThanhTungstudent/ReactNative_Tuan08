import { SQLiteProvider } from 'expo-sqlite';
import { Slot } from 'expo-router';
import { migrateDbIfNeeded } from '../src/data/migrate';
import { SafeAreaProvider } from 'react-native-safe-area-context'; 

export default function RootLayout() {
  return (
    <SafeAreaProvider> 
      <SQLiteProvider databaseName="tasks.db" onInit={migrateDbIfNeeded}>
        <Slot />
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
