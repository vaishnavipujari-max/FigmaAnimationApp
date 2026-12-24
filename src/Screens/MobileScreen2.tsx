
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
} from 'react-native';

type MobileScreen2Props = {
  onNext: () => void;
};

const MobileScreen2 = ({onNext}: MobileScreen2Props) => {
  const [mobileNumber, setMobileNumber] = useState('');

  const handleNext = () => {
    if (mobileNumber.length !== 10) {
      console.log('Please enter a valid 10-digit number');
      return;
    }

    console.log('Mobile Number:', mobileNumber);
    onNext();
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>What's your Number?</Text>

      <Text style={styles.subtitle}>
        We need it to search for your account or create a new one.
      </Text>

     
      <View style={styles.inputContainer}>
        <Text style={styles.flag}>🇺🇸 ⌄</Text>

        <Text style={styles.countryCode}></Text>

        <View style={styles.separator} />

        <TextInput
          style={styles.input}
          placeholder="Phone number"
          placeholderTextColor="#777777"
          keyboardType="number-pad"
          maxLength={10}
          value={mobileNumber}
          onChangeText={setMobileNumber}
        />
      </View>

      <View style={styles.bottomContainer}>
        <Pressable
          style={styles.button}
          onPress={() => onNext()}
          >
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 25,
    paddingTop: 70,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 90,
  },

  subtitle: {
    fontSize: 15,
    color: '#E6D6EF',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 25,
  },

  inputContainer: {
    height: 60,
    backgroundColor: '#BDBDBD.',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#808080',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  flag: {
    fontSize: 22,
    marginRight: 10,
  },

  countryCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#351044',
  },

  separator: {
    width: 2,
    height: 28,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#222222',
    letterSpacing:0,
  },

  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 60,
  },

  button: {
    height: 60,
    backgroundColor: '#77F7FF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#17283A',
  },
});

export default MobileScreen2;
