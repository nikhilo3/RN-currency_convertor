import {
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {currencyByRupee} from './constants';
import CurrencyBtn from './components/CurrencyBtn';
import Snackbar from 'react-native-snackbar';

const App = () => {
  const [input, setInput] = useState('');
  const [resultValue, setResultValue] = useState('');
  const [targetCurrency, setTargetCurrency] = useState('');

  const handletargetcurrency = (targetItem: Currency) => {
    if (!input) {
      return Snackbar.show({
        text: 'Enter A Value to Convert',
        backgroundColor: 'red',
        textColor: 'white',
      });
    }

    const inputvalue = parseFloat(input);

    if (!isNaN(inputvalue)) {
      const convertedValue = inputvalue * targetItem.value;

      const result = `${targetItem.symbol} ${convertedValue.toFixed(2)}`;
      setResultValue(result);
      setTargetCurrency(targetItem.name);
    } else {
      return Snackbar.show({
        text: 'Not a Valid Number',
        backgroundColor: 'red',
        textColor: 'white',
      });
    }
  };

  return (
    <>
      <StatusBar />

      <View style={styles.container}>
        <View style={styles.topContainer}>
          {resultValue && (
            <Text style={[styles.text, styles.heading]}>{resultValue} 🤑</Text>
          )}

          <View style={styles.inputcontainer}>
            <Text style={[styles.text, {fontSize: 30}]}>₹</Text>
            <TextInput
              style={styles.input}
              maxLength={12}
              clearButtonMode="always"
              keyboardType="number-pad"
              placeholder="Enter Amount In Ruppes"
              value={input}
              onChangeText={setInput}
            />
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <FlatList
            numColumns={1}
            data={currencyByRupee}
            keyExtractor={item => item.name}
            renderItem={({item}) => (
              <Pressable
                style={[styles.button, targetCurrency === item.name && styles.selected]}
                onPress={() => {
                  handletargetcurrency(item);
                }}>
                <CurrencyBtn {...item} />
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
    backgroundColor: 'black',
  },
  topContainer: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  text: {
    color: 'white',
  },
  heading: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  inputcontainer: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 50,
    alignItems: 'center',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 8,
    width: '65%',
  },
  bottomContainer: {
    // flex: 3,
    height: '70%',
  },
  button: {
    margin: 12,
    height: 80,
    justifyContent: 'center',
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
