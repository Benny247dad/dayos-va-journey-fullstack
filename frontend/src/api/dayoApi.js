import { supabase } from './supabaseClient';

export const fetchMilestones = async () => {
    const { data, error } = await supabase
        .from('milestones')
        .select('*')
        .order('day', { ascending: true });

    if (error) {
        console.error('Error fetching milestones:', error);
        return [];
    }
    return data;
};

export const submitChallenge = async (challengeData) => {
    const { data, error } = await supabase
        .from('user_challenges')
        .insert([challengeData]);

    if (error) {
        console.error('Error submitting challenge:', error);
        throw error;
    }
    return data;
};

export const fetchDayoProgress = async () => {
    const startDate = new Date('2025-08-30');
    const today = new Date();
    const oneDay = 1000 * 60 * 60 * 24;
    const diffDays = Math.round((today - startDate) / oneDay);
    const currentDay = Math.min(diffDays > 0 ? diffDays : 1, 100);
    return currentDay;
};