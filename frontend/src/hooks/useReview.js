import { useState, useEffect, useCallback } from 'react';
import { wordApi } from '../services/api';
import toast from 'react-hot-toast';

export const useReview = (devMode) => {
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const loadDue = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await wordApi.getDue();
      setQueue(data);
      setCurrentIndex(0);
      setRevealed(false);
      setSessionDone(data.length === 0);
      setReviewed(0);
    } catch {
      toast.error('Failed to load review queue.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadDue(); }, [loadDue]);

  const reveal = useCallback(() => setRevealed(true), []);

  const submitAnswer = useCallback(
    async (isCorrect) => {
      if (submitting) return;
      const word = queue[currentIndex];
      if (!word) return;

      setSubmitting(true);
      try {
        await wordApi.submitReview(word._id, isCorrect, devMode);
        setReviewed((r) => r + 1);

        const nextIndex = currentIndex + 1;
        if (nextIndex >= queue.length) {
          setSessionDone(true);
        } else {
          setCurrentIndex(nextIndex);
          setRevealed(false);
        }
      } catch {
        toast.error('Failed to submit review. Try again.');
      } finally {
        setSubmitting(false);
      }
    },
    [queue, currentIndex, devMode, submitting]
  );

  const currentWord = queue[currentIndex] || null;
  const total = queue.length;
  const progress = total > 0 ? (reviewed / total) * 100 : 0;

  return {
    queue,
    currentWord,
    revealed,
    loading,
    submitting,
    sessionDone,
    reviewed,
    total,
    progress,
    reveal,
    submitAnswer,
    reload: loadDue,
  };
};
