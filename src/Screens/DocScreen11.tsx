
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

interface Props {
  onNext: () => void;
}

const DocScreen11: React.FC<Props> = ({onNext}) => {
  return (
    <View style={styles.container}>
      <StatusBar 
      backgroundColor="#351044" 
      barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>
          Confirm Your Documentation
        </Text>

        <Text style={styles.subtitle}>
          Here, submit your documents according to the joining requirements.
        </Text>

       
        <View style={styles.stepCard}>
          <View style={styles.stepContent}>
            <Text style={styles.stepBadge}>Step 1</Text>
            <Text style={styles.stepTitle}>Vehicle and Locality</Text>
          </View>

          <Image
            source={require('../assets/images/document.png')}
            style={styles.stepImage}
            resizeMode="contain"
          />
        </View>

        
        <View style={styles.stepCard}>
          <View style={styles.stepContent}>
            <Text style={styles.stepBadge}>Step 2</Text>
            <Text style={styles.stepTitle}>Personal Information</Text>
            
          </View>

          <Image
            source={require('../assets/images/step2image.png')}
            style={styles.stepImage}
            resizeMode="contain"
          />
        </View>

      
        <View style={styles.stepCard}>
          <View style={styles.stepContent}>
            <Text style={styles.stepBadge}>Step 3</Text>
            <Text style={styles.stepTitle}>Document Verification</Text>
          </View>

          <Image
            source={require('../assets/images/step3image.png')}
            style={styles.stepImage}
            resizeMode="contain"
          />
        </View>
      </ScrollView>

      <Pressable
        style={styles.continueButton}
        onPress={onNext}>
        <Text style={styles.continueText}>Continue</Text>
      </Pressable>
    </View>
  );
};

export default DocScreen11;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 55,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 70,
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 18,
    color: '#D5C6DF',
    textAlign: 'center',
    marginBottom: 35,
    lineHeight: 25,
  },

  stepCard: {
  width: '100%',
  backgroundColor: '#51405A',
  borderRadius: 16,
  padding: 11,
  marginBottom: 25,
  minHeight: 90,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#808080',
},


  stepContent: {
    flex: 1,

  },

  stepBadge: {
    fontSize: 16,
    color:'#FFFFFF',
    backgroundColor: 'transparent',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 1,
    borderRadius: 7,
    marginBottom: 12,
    fontWeight: 'bold',
  },

  stepTitle: {
    fontSize: 17,
    fontWeight: 'normal',
    color: '#D5CDD9',
  },

  stepDescription: {
    fontSize: 12,
    color: '#D5C6DF',
    marginTop: 6,
  },

  stepImage: {
    width: 65,
    height: 65,
    marginLeft: 10,
  },

  continueButton: {
    height: 55,
    backgroundColor: '#77F7FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },

  continueText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#351044',
  },
});
