import { useIsFocused } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, globalStyles } from '../styles/globalStyles';
import { Habit, storage } from '../utils/storage';

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  return days;
}

export default function StatsScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const isFocused = useIsFocused();
  const days = getLast7Days();
  const todayStr = new Date().toISOString().split('T')[0];

  // State to track selected day (defaults to Today)
  const [selectedDateStr, setSelectedDateStr] = useState<string>(todayStr);

  useEffect(() => {
    if (isFocused) storage.getHabits().then(setHabits);
  }, [isFocused]);

  // Toggle completion for the currently SELECTED date
  const toggleDateForHabit = async (id: string) => {
    const wasDone = habits.find(h => h.id === id)?.history.includes(selectedDateStr);
    
    const updated = habits.map(h => {
      if (h.id === id) {
        const done = h.history.includes(selectedDateStr);
        const nextHistory = done 
          ? h.history.filter(d => d !== selectedDateStr) 
          : [...h.history, selectedDateStr];
          
        const nextStreak = done ? Math.max(0, h.streak - 1) : h.streak + 1;
        return { ...h, history: nextHistory, streak: nextStreak };
      }
      return h;
    });

    const nowDone = updated.find(h => h.id === id)?.history.includes(selectedDateStr);
    if (nowDone && !wasDone) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    setHabits(updated);
    await storage.saveHabits(updated);
  };

  return (
    <SafeAreaView style={globalStyles.container} edges={['top']}>
      <Text style={globalStyles.title}>Your Progress</Text>
      <Text style={globalStyles.subtitle}>This week, at a glance</Text>

      {/* Interactive Calendar Row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 20 }}>
        {days.map((d, i) => {
          const dateStr = d.toISOString().split('T')[0];
          const isSelected = dateStr === selectedDateStr;

          return (
            <TouchableOpacity 
              key={i} 
              onPress={() => {
                Haptics.selectionAsync();
                setSelectedDateStr(dateStr);
              }}
              style={{ alignItems: 'center' }}
            >
              <Text style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6 }}>
                {DAY_LABELS[d.getDay()]}
              </Text>
              <View style={{
                width: 36, 
                height: 36, 
                borderRadius: 18,
                alignItems: 'center', 
                justifyContent: 'center',
                backgroundColor: isSelected ? COLORS.textDark : 'transparent',
                borderWidth: isSelected ? 0 : 1, 
                borderColor: 'rgba(0,0,0,0.1)',
              }}>
                <Text style={{ 
                  color: isSelected ? COLORS.white : COLORS.textDark, 
                  fontWeight: '700' 
                }}>
                  {d.getDate()}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Habit List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {habits.length === 0 ? (
          <Text style={{ color: COLORS.textMuted, textAlign: 'center', marginTop: 40 }}>
            No habits yet — add one from the Create tab!
          </Text>
        ) : (
          habits.map(habit => {
            const doneCount = days.filter(d => habit.history.includes(d.toISOString().split('T')[0])).length;
            const doneOnSelectedDate = habit.history.includes(selectedDateStr);

            return (
              <View 
                key={habit.id} 
                style={[
                  globalStyles.card, 
                  { backgroundColor: habit.color, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={globalStyles.cardTitle}>{habit.title}</Text>
                  <Text style={{ color: COLORS.textDark, marginTop: 4 }}>{doneCount}/7 days this week</Text>
                  <Text style={{ color: COLORS.textDark, marginTop: 2 }}>🔥 {habit.streak} day streak</Text>
                </View>
                <TouchableOpacity
                  onPress={() => toggleDateForHabit(habit.id)}
                  style={{
                    width: 44, 
                    height: 44, 
                    borderRadius: 14,
                    backgroundColor: doneOnSelectedDate ? COLORS.textDark : COLORS.white,
                    alignItems: 'center', 
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: doneOnSelectedDate ? COLORS.white : COLORS.textDark, fontWeight: '700' }}>
                    {doneOnSelectedDate ? '✓' : '+'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}