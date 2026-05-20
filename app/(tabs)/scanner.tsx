import { View, Text, StyleSheet, TextInput, SafeAreaView } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Search } from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';

export default function ScannerScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <Search color={Colors.primary} size={20} style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search for your preferred restaurant" 
          placeholderTextColor={Colors.gray}
        />
      </View>
      
      <View style={styles.content}>
        <Text style={styles.orText}>or</Text>
        
        <View style={styles.qrContainer}>
          <QRCode
            value="https://supamenu.app/scan"
            size={100}
            color="#000"
            backgroundColor={Colors.secondary}
          />
        </View>
        
        <Text style={styles.scanText}>Scan, Pay & Enjoy!</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: 20,
    marginHorizontal: 30,
    marginTop: 50,
    paddingHorizontal: 15,
    height: 40,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#000',
    fontSize: 12,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 50,
  },
  qrContainer: {
    backgroundColor: Colors.secondary,
    padding: 10,
    borderRadius: 8,
    marginBottom: 30,
  },
  scanText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
