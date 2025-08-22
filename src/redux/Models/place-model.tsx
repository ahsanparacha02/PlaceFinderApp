export interface Place {
  description: string;
  place_id: string;
}

export interface PlacesState {
  results: Place[];
  history: Place[];
  selectedLocation: Location | null;
  loading: boolean;
  error: string | null;
}

export interface Location {
  lat: number;
  lng: number;
}
