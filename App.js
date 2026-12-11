import { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Keyboard,
  Pressable,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAVORITE_FOODS = [
  { id: '1', name: 'Chicken adobo', emoji: '🍗' },
  { id: '2', name: 'Sinigang', emoji: '🍲' },
  { id: '3', name: 'Pancit canton', emoji: '🍜' },
  { id: '4', name: 'Pizza', emoji: '🍕' },
  { id: '5', name: 'Halo-halo', emoji: '🍧' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(3);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const colors = isDarkMode ? darkColors : lightColors;
  const styles = createStyles(colors);

  const showGreeting = name.trim().length > 0;

  function showWelcomeAlert() {
    Keyboard.dismiss();
    Alert.alert(
      'Nice work!',
      'You tried the input, counter, Pressable, Switch, Alert, and FlatList components.',
      [{ text: 'OK' }]
    );
  }

  function renderFood({ item, index }) {
    return (
      <View style={styles.foodRow}>
        <View style={styles.foodIcon}>
          <Text style={styles.foodEmoji}>{item.emoji}</Text>
        </View>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodNumber}>{String(index + 1).padStart(2, '0')}</Text>
      </View>
    );
  }

  function renderHeader() {
    return (
      <View>
        <View style={styles.topLine}>
          <Text style={styles.eyebrow}>REACT NATIVE · LAB 07</Text>
          <View style={styles.modePill}>
            <Text style={styles.modePillText}>{isDarkMode ? 'DARK' : 'LIGHT'}</Text>
          </View>
        </View>

        <Text style={styles.title}>Input &amp; interaction</Text>
        <Text style={styles.subtitle}>A little practice with native controls.</Text>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>01 / YOUR DETAILS</Text>
          <Text style={styles.fieldLabel}>What should we call you?</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={colors.muted}
            autoCapitalize="words"
            returnKeyType="next"
            style={styles.input}
            accessibilityLabel="Your name"
          />

          <Text style={[styles.fieldLabel, styles.secondField]}>How old are you?</Text>
          <TextInput
            value={age}
            onChangeText={setAge}
            placeholder="Enter your age"
            placeholderTextColor={colors.muted}
            keyboardType="numeric"
            returnKeyType="done"
            style={styles.input}
            accessibilityLabel="Your age"
          />

          <View style={styles.greetingBox}>
            <Text style={styles.greetingEmoji}>{showGreeting ? '👋' : '✨'}</Text>
            <View style={styles.greetingCopy}>
              <Text style={styles.greetingTitle}>
                {showGreeting ? `Hello, ${name.trim()}!` : 'Your greeting goes here'}
              </Text>
              <Text style={styles.greetingDetail}>
                {age.trim() ? `Nice to meet you, age ${age.trim()}.` : 'Type your name to see it update.'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>02 / COUNTER</Text>
          <Text style={styles.cardTitle}>Count something</Text>
          <Text style={styles.cardDescription}>Use the buttons to change the number.</Text>
          <View style={styles.counterRow}>
            <View style={styles.counterButton}>
              <Button title="−" color={colors.accent} onPress={() => setCount((value) => value - 1)} />
            </View>
            <Text style={styles.countValue}>{count}</Text>
            <View style={styles.counterButton}>
              <Button title="+" color={colors.accent} onPress={() => setCount((value) => value + 1)} />
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Reset counter to zero"
            onPress={() => setCount(0)}
            style={({ pressed }) => [styles.resetButton, pressed && styles.resetButtonPressed]}
          >
            {({ pressed }) => (
              <Text style={styles.resetButtonText}>{pressed ? 'LET GO TO RESET' : 'RESET COUNTER'}</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>03 / APPEARANCE</Text>
          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.cardTitle}>Dark mode</Text>
              <Text style={styles.cardDescription}>Change the screen colors.</Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: colors.switchTrack, true: colors.accent }}
              thumbColor={isDarkMode ? '#FFFFFF' : '#F7FAFC'}
              accessibilityLabel="Toggle dark mode"
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>04 / NATIVE DIALOG</Text>
          <Text style={styles.cardTitle}>Ready for a quick check?</Text>
          <Text style={styles.cardDescription}>Tap below to show a native alert.</Text>
          <View style={styles.alertButton}>
            <Button title="SHOW ALERT" color={colors.accent} onPress={showWelcomeAlert} />
          </View>
        </View>

        <View style={styles.foodHeading}>
          <View>
            <Text style={styles.sectionLabel}>05 / FAVORITES</Text>
            <Text style={styles.cardTitle}>Foods I like</Text>
          </View>
          <Text style={styles.foodCount}>05 ITEMS</Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={FAVORITE_FOODS}
        renderItem={renderFood}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={<Text style={styles.footer}>MADE FOR LAB 07 · EXPO</Text>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const lightColors = {
  background: '#F3F6FA',
  surface: '#FFFFFF',
  text: '#142033',
  muted: '#77849A',
  border: '#E7ECF2',
  accent: '#4C68E8',
  accentSoft: '#EEF1FF',
  switchTrack: '#CDD5E1',
};

const darkColors = {
  background: '#111827',
  surface: '#1C2636',
  text: '#F5F7FC',
  muted: '#A1AEC1',
  border: '#303C4D',
  accent: '#8EA1FF',
  accentSoft: '#2B3553',
  switchTrack: '#4B586B',
};

function createStyles(colors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    list: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 30 },
    topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    eyebrow: { color: colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.6 },
    modePill: { backgroundColor: colors.accentSoft, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 20 },
    modePillText: { color: colors.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
    title: { color: colors.text, fontSize: 30, lineHeight: 36, fontWeight: '800', letterSpacing: -0.8 },
    subtitle: { color: colors.muted, fontSize: 15, marginTop: 6, marginBottom: 22 },
    card: { backgroundColor: colors.surface, borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: colors.border },
    sectionLabel: { color: colors.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 12 },
    fieldLabel: { color: colors.text, fontSize: 13, fontWeight: '700', marginBottom: 7 },
    secondField: { marginTop: 14 },
    input: { height: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, color: colors.text, backgroundColor: colors.background, fontSize: 15 },
    greetingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.accentSoft, borderRadius: 14, padding: 13, marginTop: 16 },
    greetingEmoji: { fontSize: 24, marginRight: 11 },
    greetingCopy: { flex: 1 },
    greetingTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
    greetingDetail: { color: colors.muted, fontSize: 12, marginTop: 3 },
    cardTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
    cardDescription: { color: colors.muted, fontSize: 13, marginTop: 4, lineHeight: 19 },
    counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 16, marginBottom: 10 },
    counterButton: { width: 76, overflow: 'hidden', borderRadius: 10, backgroundColor: colors.accentSoft },
    countValue: { color: colors.text, width: 76, textAlign: 'center', fontSize: 30, fontWeight: '800' },
    resetButton: { minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent, marginTop: 4 },
    resetButtonPressed: { backgroundColor: colors.text, transform: [{ scale: 0.98 }] },
    resetButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
    switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    switchCopy: { flex: 1, paddingRight: 12 },
    alertButton: { overflow: 'hidden', borderRadius: 10, backgroundColor: colors.accentSoft, marginTop: 15 },
    foodHeading: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 2, marginBottom: 11 },
    foodCount: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
    foodRow: { minHeight: 62, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border },
    foodIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
    foodEmoji: { fontSize: 19 },
    foodName: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '700' },
    foodNumber: { color: colors.muted, fontSize: 11, fontWeight: '700' },
    separator: { height: 8 },
    footer: { color: colors.muted, fontSize: 10, textAlign: 'center', fontWeight: '700', letterSpacing: 1.2, marginTop: 22, marginBottom: 4 },
  });
}
