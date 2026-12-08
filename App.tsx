import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

export default function App() {
  const [screen, setScreen] = useState('Main');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(0);
  const [overtime, setOvertime] = useState(0);
  const [total, setTotal] = useState(0);
  const [tax, setTax] = useState(0);

  function calculate() {
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      !hours.trim() || !rate.trim() || !taxRate.trim() ||
      !Number.isFinite(h) || !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 || r < 0 || t < 0 || t > 100
    ) {
      Alert.alert('Invalid Input', 'Please enter valid numbers.');
      return;
    }

    const regularPay = Math.min(h, 40) * r;
    const overtimePay = Math.max(h - 40, 0) * r * 1.5;

    setPay(regularPay);
    setOvertime(overtimePay);
    setTotal(regularPay + overtimePay);
    setTax(regularPay * (t / 100));
  }

  function navigate(destination: string) {
    setScreen(destination);
    setDrawerOpen(false);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => setDrawerOpen(!drawerOpen)}>
            <Text style={styles.menu}>☰</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{screen}</Text>
        </View>

        {screen === 'Main' ? (
          <View style={styles.content}>
            <Text style={styles.heading}>Pay Calculator</Text>

            <Text>Hours Worked</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={hours}
              onChangeText={setHours}
              placeholder="Enter hours"
            />

            <Text>Hourly Rate ($)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={rate}
              onChangeText={setRate}
              placeholder="Enter hourly rate"
            />

            <Text>Tax Rate (%)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={taxRate}
              onChangeText={setTaxRate}
              placeholder="Enter tax rate"
            />

            <Button title="Calculate" onPress={calculate} />

            <View style={styles.results}>
              <Text style={styles.result}>Pay: ${pay.toFixed(2)}</Text>
              <Text style={styles.result}>Overtime Pay: ${overtime.toFixed(2)}</Text>
              <Text style={styles.result}>Total Pay: ${total.toFixed(2)}</Text>
              <Text style={styles.result}>Tax: ${tax.toFixed(2)}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            <Text style={styles.heading}>About</Text>
            <Text style={styles.result}>Name: Abigail Williams</Text>
            <Text style={styles.result}>Student ID: 101243674</Text>
            <Button title="Back to Main" onPress={() => navigate('Main')} />
          </View>
        )}

        {drawerOpen && (
          <View style={styles.overlay}>
            <TouchableOpacity
              style={styles.backdrop}
              onPress={() => setDrawerOpen(false)}
            />
            <View style={styles.drawer}>
              <Text style={styles.heading}>Navigation</Text>

              <TouchableOpacity onPress={() => navigate('Main')}>
                <Text style={styles.drawerItem}>Main</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigate('About')}>
                <Text style={styles.drawerItem}>About</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2457A7',
    padding: 16,
  },
  menu: {
    color: 'white',
    fontSize: 26,
    marginRight: 20,
  },
  title: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 12,
    marginTop: 5,
    marginBottom: 15,
  },
  results: {
    marginTop: 25,
  },
  result: {
    fontSize: 18,
    marginBottom: 12,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  drawer: {
    width: 250,
    backgroundColor: 'white',
    padding: 20,
  },
  drawerItem: {
    fontSize: 18,
    paddingVertical: 15,
  },
});
