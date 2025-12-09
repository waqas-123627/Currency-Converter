import { StyleSheet, Text, View } from 'react-native';
import { PropsWithChildren } from 'react';
import React from 'react';

type CurrencyButtomProps = PropsWithChildren<{
  name: String;
  flag: String;
}>;

const Home = (props: CurrencyButtomProps) => {
  return (
    <View style={styles.buttonContainer}>
      <Text style={styles.flag}>{props.flag}</Text>
      <Text style={styles.currency}>{props.name}</Text>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  buttonContainer: {
    alignItems: 'center',
  },

  flag: {
    fontSize: 20,
    color: '#ffff',
    marginBottom: 4,
  },

  currency: {
    fontSize: 18,
    color: '#000',
    fontWeight: 500,
  },
});
