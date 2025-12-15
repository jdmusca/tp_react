import { useRouter } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* navigation vers écran étudiants */}
      <Button
        title="Carte Étudiant"
        onPress={() => {
          console.log('pressed: etudiants');
          router.push('/etudiants');
        }}
      />

      {/* navigation vers écran groupes */}
      <Button
        title="Carte Groupe"
        onPress={() => {
          console.log('pressed: groupes');
          router.push('/groupes');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    padding: 20,
  },
});
