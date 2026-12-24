
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';

type DocScreen8Props = {
  onNext: () => void;
};

const DocScreen8 = ({onNext}: DocScreen8Props) => {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#351044"
        barStyle="light-content"
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>
          Confirm Your Documentation
        </Text>

        <Text style={styles.subtitle}>
          Here, submit your documents according to the joining requirements.
        </Text>

        {/* STEP 1 */}
        <View style={styles.stepCard}>
          <View style={styles.stepTextContainer}>
            <Text style={styles.stepBadge}>Step 1</Text>
            <Text style={styles.stepTitle}>
              Vehicle and Locality
            </Text>
          </View>

          <Image
            source={require('../assets/images/Doc_Image.png')}
            style={styles.documentImage}
            resizeMode="contain"
          />
        </View>

        {/* STEP 2 */}
        <View style={styles.stepCard}>
          <View style={styles.stepTextContainer}>
            <Text style={styles.stepBadge}>Step 2</Text>
            <Text style={styles.stepTitle}>
              Submit Information
            </Text>
          </View>

          <Image
            source={require('../assets/images/step2image.png')}
            style={styles.documentImage}
            resizeMode="contain"
          />
        </View>

        {/* STEP 3 */}
        <View style={styles.stepCard}>
          <View style={styles.stepTextContainer}>
            <Text style={styles.stepBadge}>Step 3</Text>
            <Text style={styles.stepTitle}>
              Documentation
            </Text>
            
          </View>
        </View>

        {/* CONTINUE BUTTON */}
        <Pressable
          style={styles.continueButton}
          onPress={onNext}
        >
          <Text style={styles.continueButtonText}>
            Continue
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

export default DocScreen8;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 22,
    paddingTop: 100,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '600',
    marginTop: 20,
  },

  subtitle: {
    color: '#D5C8DA',
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 30,
    marginTop: 12,
    marginBottom: 45,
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

  stepTextContainer: {
    flex: 1,
    paddingRight: 5,
  },


  stepBadge: {
  color: '#FFFFFF',
  backgroundColor: 'transparent',
  alignSelf: 'flex-start',
  paddingHorizontal: 12,
  paddingVertical: 5,
  borderRadius: 8,
  fontSize: 18,
  marginBottom: 10,
},

  stepTitle: {
    color: '#D5CDD9',
    fontSize: 17,
    fontWeight: '500',
  },

  description: {
    color: '#C9BECF',
    fontSize: 12,
    marginTop: 7,
    lineHeight: 18,
  },

  documentImage: {
    width: 65,
    height: 65,
    marginLeft: 8,
  },

  continueButton: {
    backgroundColor: '#B0B0B0',
    height: 55,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 150,
    marginBottom: 90,
  },

  continueButtonText: {
    color: '#351044',
    fontSize: 19,
    fontWeight: 'bold',
  },
});
