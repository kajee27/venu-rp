import { create } from 'zustand';

const useStore = create((set) => ({
  selectedStyle: '',
  setSelectedStyle: (style) => set({ selectedStyle: style }),

  selectedDesign: null,
  setSelectedDesign: (design) => set({ selectedDesign: design }),

  recommendations: [],
  setRecommendations: (recs) => set({ recommendations: recs }),

  // New state for customization flow
  selectedRecommendation: null,
  setSelectedRecommendation: (recommendation) => set({ selectedRecommendation: recommendation }),

  generatedDesign: null,
  setGeneratedDesign: (design) => set({ generatedDesign: design }),

  // Reset function to clear states when needed
  resetDesignStates: () => set({
    selectedDesign: null,
    selectedRecommendation: null,
    generatedDesign: null
  })
}));

export default useStore;