import { useState, useEffect, useCallback } from 'react';
import { wordApi } from '../services/api';
import toast from 'react-hot-toast';

export const useWords = () => {
  const [words, setWords] = useState([]);
  const [stats, setStats] = useState({ total: 0, dueNow: 0, neverReviewed: 0, mastered: 0 });
  const [loading, setLoading] = useState(true);

  const loadWords = useCallback(async () => {
    try {
      const [allWords, wordStats] = await Promise.all([wordApi.getAll(), wordApi.getStats()]);
      setWords(allWords);
      setStats(wordStats);
    } catch {
      toast.error('Failed to load words.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadWords(); }, [loadWords]);

  const addWord = useCallback(async (word) => {
    const toastId = toast.loading(`Looking up "${word}"…`);
    try {
      const newWord = await wordApi.add(word);
      setWords((prev) => [newWord, ...prev]);
      setStats((s) => ({ ...s, total: s.total + 1, dueNow: s.dueNow + 1 }));
      toast.success(`"${newWord.word}" added!`, { id: toastId });
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not add word.';
      toast.error(msg, { id: toastId });
      return false;
    }
  }, []);

  const deleteWord = useCallback(async (id) => {
    try {
      await wordApi.delete(id);
      setWords((prev) => prev.filter((w) => w._id !== id));
      setStats((s) => ({ ...s, total: Math.max(0, s.total - 1) }));
      toast.success('Word removed.');
    } catch {
      toast.error('Could not delete word.');
    }
  }, []);

  return { words, stats, loading, addWord, deleteWord, refresh: loadWords };
};
