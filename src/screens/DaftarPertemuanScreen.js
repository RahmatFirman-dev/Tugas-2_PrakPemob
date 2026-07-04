import React from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { pertemuanList } from '../data/scheduleData';
import { colors } from '../theme/colors';

function PertemuanItem({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.matkulName}>{item.matkul}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Pertemuan {item.pertemuanKe}</Text>
        </View>
      </View>
      <Text style={styles.topik}>{item.topik}</Text>
      <Text style={styles.tanggal}>{item.tanggal}</Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

function ListHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.eyebrow}>SEMESTER GANJIL 2025/2026</Text>
      <Text style={styles.title}>Daftar Pertemuan</Text>
      <Text style={styles.subtitle}>Total {pertemuanList.length} pertemuan · Semester Ganjil</Text>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyMark} />
      <Text style={styles.emptyTitle}>Belum Ada Pertemuan</Text>
      <Text style={styles.emptyText}>Data pertemuan untuk semester ini belum tersedia.</Text>
    </View>
  );
}

// Halaman B — Daftar Pertemuan, dirender menggunakan FlatList dengan
// keyExtractor, ItemSeparatorComponent, ListHeaderComponent, dan ListEmptyComponent.
export default function DaftarPertemuanScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <FlatList
        data={pertemuanList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PertemuanItem item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  listContent: { paddingBottom: 32, flexGrow: 1 },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 },
  eyebrow: { fontSize: 11, fontWeight: '700', color: colors.accent, letterSpacing: 1.2, marginBottom: 6 },
  title: { fontSize: 26, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 14, color: colors.textSecondary },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 },
  matkulName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  badge: { backgroundColor: colors.primary, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
  topik: { fontSize: 14, color: colors.textSecondary, marginBottom: 6, lineHeight: 19 },
  tanggal: { fontSize: 12, fontWeight: '600', color: colors.textTertiary },
  separator: { height: 10 },
  emptyState: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40 },
  emptyMark: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.border, marginBottom: 16 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 6 },
  emptyText: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', lineHeight: 18 },
});
