import React, {useState} from 'react';
import {Keyboard, StyleSheet, Text, View} from 'react-native';
import {SearchBar, List} from '@ant-design/react-native';
import {
  setResults,
  addToHistory,
  setSelectedLocation,
  setError,
  setLoading,
} from '../redux/Slices/Places/placeSlice';
import {RootState} from '../redux/Store/store';
import {fetchPlaceDetails, fetchPlaces} from '../apis/placesApi';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import withErrorBoundary from './withErrorBoundary';
import {errorMessage} from '../utils/constant';

const SearchInput = () => {
  const [query, setQuery] = useState('');
  const dispatch = useAppDispatch();

  const results = useAppSelector((state: RootState) => state.places.results);
  const error = useAppSelector((state: RootState) => state.places.error);
  const loading = useAppSelector((state: RootState) => state.places.loading);

  const handleSearch = async (text: string) => {
    try {
      setQuery(text);
      if (text.length < 1) {
        dispatch(setResults([]));
        return;
      }
      dispatch(setLoading(true));
      const places = await fetchPlaces(text);
      if (places.length === 0) {
        dispatch(setResults([]));
        dispatch(setError(errorMessage.NoRecordFound));
      } else {
        dispatch(setResults(places));
      }
    } catch (err) {
      dispatch(setError(errorMessage.FailedFetchPlaces));
    }
  };

  const onCancel = () => {
    setQuery('');
    dispatch(setResults([]));
    dispatch(setSelectedLocation(null));
  };
  const handleSelect = async (place: any) => {
    try {
      dispatch(addToHistory(place));
      setQuery(place.description);
      const location = await fetchPlaceDetails(place.place_id);
      dispatch(setSelectedLocation(location));
      dispatch(setResults([]));
      Keyboard.dismiss();
    } catch (err) {
      dispatch(setResults([]));
      dispatch(setError(errorMessage.FailedFetchPlaceDetail));
    }
  };

  return (
    <View>
      <SearchBar
        value={query}
        placeholder="Search places"
        onChange={handleSearch}
        onCancel={onCancel}
        showCancelButton
        style={styles.input}
      />
      <List>
        <>
          {loading && <Text style={styles.loadingLabel}>Loading...</Text>}
          {error && <Text style={styles.errorLabel}>{error}</Text>}
          {results.map(item => (
            <List.Item key={item.place_id} onPress={() => handleSelect(item)}>
              {item.description}
            </List.Item>
          ))}
        </>
      </List>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {borderRadius: 20},
  loadingLabel: {padding: 10},
  errorLabel: {padding: 10, color: 'red'},
});
export default withErrorBoundary(SearchInput);
