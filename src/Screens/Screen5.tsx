
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
  TextInput,
} from 'react-native';

type Screen5Props = {
  onNext: () => void;
};

const Screen5 = ({onNext}: Screen5Props) => {
  const [vehicle, setVehicle] = useState('');
  const [locality, setLocality] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>Choose Your Vehicle</Text>


   

      <View style={styles.vehicleContainer}>
        <Pressable
          style={[
            styles.vehicleCard,
            vehicle === 'Bike' && styles.selectedCard,
          ]}
          onPress={() => setVehicle('Bike')}>
          <Text style={styles.vehicleName}>Bike</Text>
           <View style={styles.dot} />
        </Pressable>

        <Pressable
          style={[
            styles.vehicleCard,
            vehicle === 'Bicycle' && styles.selectedCard,
          ]}
          onPress={() => setVehicle('Bicycle')}>
          <Text style={styles.vehicleName}>Bicycle</Text>
           <View style={styles.dot} />
        </Pressable>
      

      </View>

    

      <Text style={styles.localityTitle}>Choose Your Locality</Text>

      <TextInput
        style={styles.input}
        placeholder="Locality"
        placeholderTextColor="#B9AFC0"
        value={locality}
        onChangeText={setLocality}
      />

      
      <Pressable
        style={styles.button}
        onPress={onNext}>
        <Text style={styles.buttonText}>Next</Text>
      </Pressable>
    </View>
  );
};

export default Screen5;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 20,
    paddingTop: 100,
  },

  title: {
    fontSize: 28,
    fontWeight: 'normal',
    color: '#FFFFFF',
    marginBottom: 55,
    textAlign:'center',
    marginTop: 65,
  },

  subtitle: {
    fontSize: 15,
    color: '#D6C5DD',
    marginBottom: 30,
    textAlign:'center',
  },

  vehicleContainer: {
    flexDirection: 'column',
    gap: 15,
  },

   vehicleCard: {
    position: 'relative',
    height: 65,
    width:'350',
    backgroundColor: '#51405A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#808080',
    padding: 12,
    gap:5,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: 15,
  },

  selectedCard: {
    borderColor: '#808080',
    borderWidth: 2,
    backgroundColor: '#51405A',
  },

  vehicleName: {
    fontSize: 19,
    color: '#FFFFFF',
  },
  dot: {
  position: 'absolute',
  right: 20,
  top: '45%',
  width: 25,
  height: 25,
  borderRadius: 15,
  backgroundColor: '#7893A8',
},

  localityTitle: {
    fontSize: 25,
    fontWeight: 'normal',
    color: '#FFFFFF',
    marginTop: 25,
    marginBottom: 25,
    textAlign:'center',
    alignSelf:'center',
  },

  input: {
    height: 55,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#808080',
    backgroundColor: '#51405A',
    paddingHorizontal: 15,
    color: '#FFFFFF',
    justifyContent:'center',
    alignItems: 'flex-start',
    fontSize: 20,
  },

  button: {
    height: 55,
    backgroundColor: '#77F7FF',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 170,
  },

  buttonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#17283A',
  },
});


