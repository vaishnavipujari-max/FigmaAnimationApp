
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
  ScrollView,
} from 'react-native';

type DocScreen4Props = {
  onNext: () => void;
};

const DocScreen4 = ({onNext}: DocScreen4Props) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}> Confirm your Documentation</Text>
         
        <Text style={styles.subtitle}>
          Here, submit your documents according to
          the joining requirements.
        </Text>

        <View style={styles.stepCard}>
          <Text style={styles.stepNumber}>Step 1</Text>
          <Text style={styles.stepTitle}>
            Vehicle and Locality
          </Text>
        </View>

       
        <View style={styles.stepCard}>
          <Text style={styles.stepNumber}>Step 2</Text>
          <Text style={styles.stepTitle}>
            Submit Information
          </Text>
        </View>

       
        <View style={styles.stepCard}>
          <Text style={styles.stepNumber}>Step 3</Text>
          <Text style={styles.stepTitle}>
            Documentation
          </Text>
        </View>
      </ScrollView>

      <Pressable
        style={styles.continueButton}
        onPress={onNext}>
        <Text style={styles.continueButtonText}>
          Continue
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 22,
    paddingTop: 90,
    paddingBottom: 45,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    alignSelf:'center',
    width: '372',
    height: '60',
  },

  subtitle: {
    fontSize: 18,
    color: '#E6D6EF',
    textAlign: 'center',
    lineHeight: 30,
    marginTop: 2,
    marginBottom: 45,
  },

  stepCard: {
    height: 100,
    backgroundColor: '#51405A',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#808080',
    padding: 20,
    gap:10,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: 20,
  },

  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  stepTitle: {
    fontSize: 19,
    color: '#C4BCC9',
    marginTop: 18,
  },

  continueButton: {
    height: 60,
    backgroundColor: '#B0B0B0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    marginBottom:45,  
  },

  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#351044',
  },
});

export default DocScreen4;
