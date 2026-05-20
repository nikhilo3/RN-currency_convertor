import {StyleSheet, Text, View} from 'react-native';
import React, {CustomComponentPropsWithRef, PropsWithChildren} from 'react';

type CurrencyButtonProps = PropsWithChildren<{
  name: string;
  flag: string;
}>;

const CurrencyBtn = (props: CurrencyButtonProps) => {
  return (
    <View style={styles.buttoncontainer}>
      <Text style={styles.flag}>{props.flag}</Text>
      <Text style={styles.country}>{props.name}</Text>
    </View>
  );
};

export default CurrencyBtn;

const styles = StyleSheet.create({
  flag: {
    fontSize: 28,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  buttoncontainer: {
    alignItems: 'center',
  },
  country: {
    fontSize: 14,
    color: '#000000',
  },
});
