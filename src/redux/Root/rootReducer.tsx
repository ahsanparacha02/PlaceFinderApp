import {combineReducers} from '@reduxjs/toolkit';
import placesReducer from '../Slices/Places/placeSlice';

const rootReducer = combineReducers({
  places: placesReducer,
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
