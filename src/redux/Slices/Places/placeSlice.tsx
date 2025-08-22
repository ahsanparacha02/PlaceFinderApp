import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Location, Place, PlacesState} from '../../Models/place-model';

const initialState: PlacesState = {
  results: [],
  history: [],
  selectedLocation: null,
  loading: false,
  error: '',
};

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setResults(state, action: PayloadAction<Place[]>) {
      state.results = action.payload;
      state.loading = false;
      state.error = '';
    },
    addToHistory(state, action: PayloadAction<Place>) {
      state.history.unshift(action.payload);
    },
    setSelectedLocation(state, action: PayloadAction<Location | null>) {
      state.selectedLocation = action.payload;
      state.error = '';
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setResults,
  addToHistory,
  setSelectedLocation,
  setLoading,
  setError,
} = placesSlice.actions;
export default placesSlice.reducer;
