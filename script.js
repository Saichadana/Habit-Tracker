// ---------- Habit detail helpers ----------
function getHabitById(id) {
    const habits = getHabits();
    return habits.find(h => h.id === id);
}

function updateHabitProgress(habitId, progress) {
    const habits = getHabits();
    const habitIndex = habits.findIndex(h => h.id === habitId);
    
    if (habitIndex !== -1) {
        habits[habitIndex].current = Math.min(progress, habits[habitIndex].target);
        
        // Update weekly progress
        const today = new Date().getDay();
        habits[habitIndex].weeklyProgress = habits[habitIndex].weeklyProgress || Array(7).fill(0);
        habits[habitIndex].weeklyProgress[today] = progress;
        
        // Add to performance history
        const todayString = new Date().toISOString().split('T')[0];
        habits[habitIndex].performanceHistory = habits[habitIndex].performanceHistory || [];
        if (!habits[habitIndex].performanceHistory.includes(todayString)) {
            habits[habitIndex].performanceHistory.push(todayString);
        }
        
        saveHabits(habits);
        return habits[habitIndex];
    }
    return null;
}

function saveHabitNotes(habitId, notes) {
    localStorage.setItem(`habit_${habitId}_notes`, notes);
}

function getHabitNotes(habitId) {
    return localStorage.getItem(`habit_${habitId}_notes`) || '';
}

// Export new functions
window.getHabitById = getHabitById;
window.updateHabitProgress = updateHabitProgress;
window.saveHabitNotes = saveHabitNotes;
window.getHabitNotes = getHabitNotes;