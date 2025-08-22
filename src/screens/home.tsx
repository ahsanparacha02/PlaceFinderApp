import React, {useEffect, useState} from 'react';
import {PermissionsAndroid, Platform, View} from 'react-native';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import SearchInput from '../components/searchInput';
import {styles} from './style';
import {useAppSelector} from '../redux/hooks';
import {RootState} from '../redux/Store/store';
import Geolocation from '@react-native-community/geolocation';

const Home = () => {
  const selectedLocation = useAppSelector(
    (state: RootState) => state.places.selectedLocation,
  );
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  useEffect(() => {
    const requestPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission denied');
          return;
        }
      }
      Geolocation.getCurrentPosition(
        pos => {
          const crd = pos.coords;

          setUserLocation({
            latitude: crd.latitude,
            longitude: crd.longitude,
          });
        },
        err => {
          console.log(err);
        },
      );
    };

    requestPermission();
  }, []);
  const mapRegion = selectedLocation
    ? {
        latitude: selectedLocation.lat,
        longitude: selectedLocation.lng,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }
    : userLocation
    ? {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }
    : {
        latitude: 37.7749, // fallback if no permission
        longitude: -122.4194,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };

  return (
    <View style={styles.container}>
      <MapView
        scrollEnabled={true}
        zoomEnabled={true}
        pitchEnabled={true}
        rotateEnabled={true}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={mapRegion}>
        {selectedLocation && (
          <Marker
            coordinate={{
              latitude: selectedLocation.lat,
              longitude: selectedLocation.lng,
            }}
            title="Selected Place"
          />
        )}
        {userLocation && !selectedLocation && (
          <Marker coordinate={userLocation} title="You are here" />
        )}
      </MapView>
      <View style={styles.searchBox}>
        <SearchInput />
      </View>
    </View>
  );
};

export default Home;
