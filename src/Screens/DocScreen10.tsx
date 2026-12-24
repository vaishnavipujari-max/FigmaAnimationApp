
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

import idProofImage from '../assets/images/font_image10.png';

interface Props {
  onNext: () => void;
}

const DocScreen10: React.FC<Props> = ({onNext}) => {
  const renderDocument = (title: string, showImage: boolean = false) => (
    <View style={styles.documentSection}>
      <Text style={styles.documentTitle}>{title}</Text>

      <View style={styles.buttonRow}>
        <View style={styles.uploadBox}>
          <Text style={styles.uploadText}>Font</Text>
        </View>

        <View style={styles.uploadBox}>
          <Text style={styles.uploadText}>Back</Text>
        </View>
      </View>

      {showImage && (
        <Image
          source={idProofImage}
          style={styles.idProofImage}
          resizeMode="contain"
        />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#351044" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Submit Your Documents</Text>

        <Text style={styles.subtitle}>
          Submit your documents for verification.
        </Text>

        {renderDocument('ID Proof (Any)', true)}

        {renderDocument('Driving Licence')}

        {renderDocument('Vehicle Registration Card')}
      </ScrollView>

      <Pressable
        style={styles.continueButton}
        onPress={onNext}>
        <Text style={styles.continueText}>Next</Text>
      </Pressable>
    </View>
  );
};

export default DocScreen10;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 22,
    paddingTop: 35,
    paddingBottom: 20,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 105,
  },

  subtitle: {
    fontSize: 18,
    color: '#D5C6DF',
    textAlign: 'center',
    marginBottom: 40,
    marginTop: 15,
    lineHeight: 35,
  },

  documentSection: {
    marginBottom: 28,
  },

  documentTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 14,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 15,
  },

  uploadBox: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#F88922',
    borderRadius: 10,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },

  uploadText: {
    fontSize: 16,
    color: '#FF8C00',
    fontWeight: '600',
  },

  idProofImage: {
    width: 180,
    height: 120,
    marginTop: 12,
    alignSelf: 'flex-start',
  },

  continueButton: {
    height: 55,
    backgroundColor: '#77F7FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 10,
  },

  continueText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#351044',
  },
});

