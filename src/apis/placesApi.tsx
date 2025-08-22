import axios from 'axios';
import {GOOGLE_API_KEY} from '../utils/constant';
import {apiUrl} from './apiUrl';

export const fetchPlaces = async (input: string) => {
  if (!input) return [];
  const url = `${apiUrl.places}?input=${input}&key=${GOOGLE_API_KEY}`;
  const res = await axios.get(url);
  return res.data.predictions;
};

export const fetchPlaceDetails = async (placeId: string) => {
  const url = `${apiUrl.placeDetail}?place_id=${placeId}&key=${GOOGLE_API_KEY}`;
  const res = await axios.get(url);
  return res.data.result.geometry.location;
};
