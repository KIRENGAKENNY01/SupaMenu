import { useCallback, useRef } from 'react';
import { View, Text, StyleSheet, PanResponder } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function SplashScreen() {
  const hasNavigated = useRef(false);

  const goToWelcome = useCallback(() => {
    if (hasNavigated.current) return;
    hasNavigated.current = true;
    router.push('/welcome');
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -60 || gesture.vx < -0.5) {
          goToWelcome();
        }
      },
    }),
  ).current;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Text style={styles.logoText}>
        <Text style={styles.blackText}>Supa</Text>
        <Text style={styles.whiteText}>Menu</Text>
      </Text>
      <Text style={styles.hint}>Swipe left to continue</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 42,
    fontWeight: 'bold',
  },
  blackText: {
    color: '#000000',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  hint: {
    position: 'absolute',
    bottom: 48,
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 14,
  },
});
