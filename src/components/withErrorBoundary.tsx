import React from 'react';
import {View, Text} from 'react-native';

const withErrorBoundary = (WrappedComponent: React.ComponentType<any>) => {
  return (props: any) => {
    try {
      return <WrappedComponent {...props} />;
    } catch (error) {
      return (
        <View style={{padding: 20}}>
          <Text style={{color: 'red'}}>Something went wrong.</Text>
        </View>
      );
    }
  };
};
export default withErrorBoundary;
