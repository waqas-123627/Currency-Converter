import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { CurrencyByRupee } from './src/constants';
import Snackbar from 'react-native-snackbar';
import Home from './src/home';
import { TextInput } from 'react-native';

const App = () => {
  const [inputValue, setinputValue] = useState('');
  const [resultValue, setresultValue] = useState('');
  const [tragetCurrency, settragetCurrency] = useState('');

  const buttonPressed = (tragetCurrency: Currency) => {
    if (!inputValue) {
      return Snackbar.show({
        text: 'Enter a value to convert',
        backgroundColor: '#EA7773',
        textColor: '#000000',
      });
    }

    const inputAmount = parseFloat(inputValue);
    if (!isNaN(inputAmount)) {
      const convertedValue = inputAmount * tragetCurrency.value;
      const result = `${tragetCurrency.symbol} ${convertedValue.toFixed(2)}`;
      setresultValue(result);
      settragetCurrency(tragetCurrency.name);
    } else {
      return Snackbar.show({
        text: 'Not a valid number convert',
        backgroundColor: '#F4BE2c',
        textColor: '#000000',
      });
    }
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <View style={styles.rupeesContainer}>
            <Text style={styles.rupee}>&</Text>
            <TextInput
              style={styles.inputAmountField}
              maxLength={14}
              value={inputValue}
              onChangeText={setinputValue}
              keyboardType="numeric"
              placeholder="Enter amount in Rupees"
            />
          </View>
          {resultValue && <Text style={styles.resultTxt}>{resultValue}</Text>}
        </View>
        <View style={styles.bottomContainer}>
          <FlatList
            numColumns={3}
            data={CurrencyByRupee}
            keyExtractor={item => item.name}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.button,
                  tragetCurrency === item.name && styles.selected,
                ]}
                onPress={() => buttonPressed(item)}
              >
                <Home {...item} />
              </Pressable>
            )}
          />
        </View>
      </View>
    </>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#515151',
  },

  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },

  resultTxt: {
    fontSize: 32,
    color: '#000000',
    fontWeight: '800',
  },

  rupee: {
    marginRight: 8,

    fontSize: 22,
    color: '#ffff',
    fontWeight: '800',
  },

  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  inputAmountField: {
    height: 40,
    width: 200,
    padding: 8,
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },

  bottomContainer: {
    flex: 3,
  },

  button: {
    flex: 1,

    margin: 12,
    height: 60,

    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowOffset: {
      width: 1,
      height: 1,
    },

    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },

  selected: {
    backgroundColor: '#ffeaa7',
  },
});
