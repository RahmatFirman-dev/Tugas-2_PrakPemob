import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mataKuliahList } from '../data/scheduleData';
import { colors } from '../theme/colors';

// Halaman A — Ringkasan Mata Kuliah, dirender menggunakan .map() pada array statis.
export default function RingkasanScreen() {
  const totalSKS = mataKuliahList.reduce((sum, mk) => sum + mk.sks, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>SEMESTER GANJIL 2025/2026</Text>
          <Text style={styles.title}>Ringkasan Mata Kuliah</Text>
          <Text style={styles.subtitle}>{mataKuliahList.length} mata kuliah · {totalSKS} SKS</Text>
        </View>

        <View style={styles.list}>
          {mataKuliahList.map((matkul, index) => (
            <View key={matkul.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.cardIndex}>{String(index + 1).padStart(2, '0')}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{matkul.sks} SKS</Text>
                </View>
              </View>
              <Text style={styles.matkulName}>{matkul.nama}</Text>
              <Text style={styles.matkulCode}>{matkul.kode}</Text>
              <View style={styles.divider} />
              <View>
                <Text style={styles.dosenLabel}>DOSEN PENGAMPU</Text>
                <Text style={styles.dosenName}>{matkul.dosen}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: 32 },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 },
  eyebrow: { fontSize: 11, fontWeight: '700', color: colors.accent, letterSpacing: 1.2, marginBottom: 6 },
  title: { fontSize: 26, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 14, color: colors.textSecondary },
  list: { paddingHorizontal: 20, gap: 12 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cardIndex: { fontSize: 13, fontWeight: '600', color: colors.textTertiary },
  badge: { backgroundColor: colors.accentSoft, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 12, fontWeight: '700', color: colors.accent },
  matkulName: { fontSize: 17, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
  matkulCode: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  dosenLabel: { fontSize: 10, fontWeight: '700', color: colors.textTertiary, letterSpacing: 0.6, marginBottom: 2 },
  dosenName: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
});
