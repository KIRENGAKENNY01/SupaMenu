import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Star } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { submitFeedback } from '@/lib/api';

export default function FeedbackScreen() {
  const [rating, setRating] = useState(3);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    await submitFeedback(rating);
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>
        Yayy!{'\n'}
        We value all feedback,{'\n'}
        please rate your experience{'\n'}
        below:
      </Text>

      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((value) => (
          <TouchableOpacity key={value} onPress={() => setRating(value)} activeOpacity={0.7}>
            <Star
              size={40}
              color={value <= rating ? Colors.primary : '#9CA3AF'}
              fill={value <= rating ? Colors.primary : 'transparent'}
            />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.thanks}>
        Thank you for helping us{'\n'}
        improve our service !
      </Text>

      {!submitted ? (
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={submitting}>
          {submitting ? (
            <ActivityIndicator color={Colors.light} />
          ) : (
            <Text style={styles.submitText}>Submit rating</Text>
          )}
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.submitText}>Back to Home</Text>
        </TouchableOpacity>
      )}

      <View style={styles.logoBlock}>
        <Text style={styles.logo}>
          <Text style={styles.logoSupa}>Supa</Text>
          <Text style={styles.logoMenu}>Menu</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  heading: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 28,
    marginTop: 80,
    marginBottom: 40,
  },
  stars: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  thanks: {
    color: Colors.primary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 10,
    minWidth: 180,
    alignItems: 'center',
  },
  submitText: {
    color: Colors.light,
    fontWeight: 'bold',
    fontSize: 16,
  },
  logoBlock: {
    marginTop: 'auto',
    marginBottom: 48,
  },
  logo: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  logoSupa: {
    color: Colors.light,
  },
  logoMenu: {
    color: Colors.primary,
  },
});
