import React from 'react';
import { View, Text, SectionList, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { jadwalMingguan } from '../data/scheduleData';
import { colors } from '../theme/colors';

function JadwalItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.matkulName}>{item.matkul}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{item.ruangan}</Text>
        <View style={styles.dot} />
        <Text style={styles.meta}>{item.jamMulai} – {item.jamSelesai}</Text>
      </View>
    </View>
  );
}

// Header seksi dibuat dengan gaya berbeda total dari item biasa: latar
// transparan mengikuti background, garis aksen tegak, dan warna navy —
// supaya nama hari langsung terlihat sebagai pemisah kelompok.
function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionBar} />
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <Text style={styles.sectionCount}>{section.data.length} kelas</Text>
    </View>
  );
}

// Halaman C — Jadwal per Hari, dirender menggunakan SectionList
// yang mengelompokkan data berdasarkan hari.
export default function JadwalHariScreen() {
  const sections = jadwalMingguan.map((s) => ({ title: s.hari, data: s.data }));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JadwalItem item={item} />}
        renderSectionHeader={SectionHeader}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>SEMESTER GANJIL 2025/2026</Text>
            <Text style={styles.title}>Jadwal Kuliah Mingguan</Text>
            <Text style={styles.subtitle}>Dikelompokkan berdasarkan hari</Text>
          </View>
        }
        stickySectionHeadersEnabled
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  listContent: { paddingBottom: 32 },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
  eyebrow: { fontSize: 11, fontWeight: '700', color: colors.accent, letterSpacing: 1.2, marginBottom: 6 },
  title: { fontSize: 26, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 14, color: colors.textSecondary },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
  },
  sectionBar: { width: 4, height: 18, borderRadius: 2, backgroundColor: colors.primary },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.primary, flex: 1 },
  sectionCount: { fontSize: 12, fontWeight: '600', color: colors.textTertiary },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  matkulName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  meta: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: colors.textTertiary },
});
