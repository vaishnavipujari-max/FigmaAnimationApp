
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';

type DocScreen6Props = {
  onNext: () => void;
};

const DocScreen6 = ({onNext}: DocScreen6Props) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Confirm your Documentation
        </Text>

        <Text style={styles.subtitle}>
          Here, submit your documents according to
          the joining requirements.
        </Text>

        <View style={styles.stepCard}>
          <View style={styles.stepContent}>
            <Text style={styles.stepNumber}>Step 1</Text>
            <Text style={styles.stepTitle}>
              Vehicle and Locality
            </Text>
          </View>

          <Image
            source={require('../assets/images/document.png')}
            style={styles.documentImage}
            resizeMode="contain"
          />
        </View>

        
        <View style={styles.stepCard}>
          <View style={styles.stepContent}>
            <Text style={styles.stepNumber}>Step 2</Text>
            <Text style={styles.stepTitle}>
              Submit Information
            </Text>
          </View>
        </View>

      
        <View style={styles.stepCard}>
          <View style={styles.stepContent}>
            <Text style={styles.stepNumber}>Step 3</Text>
            <Text style={styles.stepTitle}>
              Documentation
            </Text>
          </View>
        </View>
      </ScrollView>

    
      <Pressable
        style={({pressed}) => [
          styles.continueButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => {
          console.log('Continue button pressed');
          onNext();
        }}
      >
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
    paddingBottom: 20,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    alignSelf: 'center',
    width: '100%',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 18,
    color: '#E6D6EF',
    textAlign: 'center',
    lineHeight: 30,
    marginTop: 12,
    marginBottom: 45,
  },

  stepCard: {
    width: '100%',
    minHeight: 90,
    backgroundColor: '#51405A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#808080',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  stepContent: {
    flex: 1,
    alignItems: 'flex-start',
  },

  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  stepTitle: {
    fontSize: 17,
    color: '#D5CDD9',
    marginTop: 7,
  },

  documentImage: {
    width: 67,
    height: 67,
    marginLeft: 8,
  },

  continueButton: {
    height: 60,
    width: '100%',
    backgroundColor: '#B0B0B0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 45,
    zIndex: 10,
    elevation: 5,
  },

  buttonPressed: {
    opacity: 0.7,
  },

  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#351044',
  },
});

export default DocScreen6;
