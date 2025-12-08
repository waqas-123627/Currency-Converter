import {
  Image,
  StyleSheet,
  Text,
  View,
  ImageSourcePropType,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import React, { JSX, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import DiceOne from './src/assets/image/dice1.png';
import DiceTwo from './src/assets/image/dice2.png';
import DiceThree from './src/assets/image/dice3.png';
import DiceFour from './src/assets/image/dice4.png';
import DiceFive from './src/assets/image/dice5.png';
import { PropsWithChildren } from 'react';

type DiceProps = PropsWithChildren<{
  imageUrl: ImageSourcePropType;
}>;
const Dice = ({ imageUrl }: DiceProps) => {
  return (
    <View>
      <Image style={styles.diceImage} source={imageUrl} />
    </View>
  );
};

const App = () => {
  const [diceImage, setdiceImage] = useState<ImageSourcePropType>(DiceOne);

  const rollDiceOnTap = () => {
    let randomNumber = Math.floor(Math.random() * 6) + 1;

    switch (randomNumber) {
      case 1:
        setdiceImage(DiceOne);
        break;
      case 2:
        setdiceImage(DiceTwo);
        break;
      case 3:
        setdiceImage(DiceThree);
        break;
      case 4:
        setdiceImage(DiceFour);
        break;
      case 5:
        setdiceImage(DiceFive);
        break;
      default:
        setdiceImage(DiceOne);
        break;
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <Dice imageUrl={diceImage} />
      <TouchableOpacity style={styles.rollDiceBtnText} onPress={rollDiceOnTap}>
        <Text style={styles.rollText}>Roll Dice</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  diceImage: {
    width: 200,
    height: 200,
  },

  rollDiceBtnText: {
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#E5E0FF',
  },

  rollText: {
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#036d5fff',
  },
});
