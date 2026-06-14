import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set, get) => ({
      // Analysis history
      history: [],
      
      addAnalysis: (analysis) => set((state) => ({
        history: [{ ...analysis, id: Date.now(), timestamp: new Date().toISOString() }, ...state.history].slice(0, 50)
      })),
      
      removeAnalysis: (id) => set((state) => ({
        history: state.history.filter(h => h.id !== id)
      })),
      
      clearHistory: () => set({ history: [] }),
      
      // Current analysis
      currentAnalysis: null,
      setCurrentAnalysis: (analysis) => set({ currentAnalysis: analysis }),
      
      // UI state
      isAnalyzing: false,
      setIsAnalyzing: (v) => set({ isAnalyzing: v }),
      
      analyzeStep: '',
      setAnalyzeStep: (step) => set({ analyzeStep: step }),
      
      // Comparison state
      compareResults: [null, null],
      setCompareResult: (index, result) => set((state) => {
        const updated = [...state.compareResults]
        updated[index] = result
        return { compareResults: updated }
      }),
      clearCompare: () => set({ compareResults: [null, null] }),
    }),
    {
      name: 'food-analyzer-storage',
      partialize: (state) => ({ history: state.history }),
    }
  )
)

export default useStore
