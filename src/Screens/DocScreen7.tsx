
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';


const {width, height} = Dimensions.get('window');
type DocScreen7Props = {
  onNext: () => void;
};

const DocScreen7 = ({onNext}: DocScreen7Props) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
       
        <Text style={styles.title}>
          Submit Your Information
        </Text>

      
        <Text style={styles.subtitle}>
          Submit your information for the further
        </Text>

       
        <View style={styles.profileContainer}>
          <Image
            source={require('../assets/images/profile_Image.png')}
            style={styles.profileImage}
            resizeMode="cover"
          />
        </View>

      
        <View style={styles.detailBox}>
          <Text style={styles.detailText}>Full Name</Text>
        </View>

      
        <View style={styles.detailBox}>
          <Text style={styles.detailText}>Date of Birth</Text>
        </View>

       
        <View style={styles.detailBox}>
          <Text style={styles.detailText}>Email Id</Text>
        </View>

      
        <View style={[styles.detailBox, styles.addressBox]}>
          <Text style={styles.detailText}>Full Address</Text>
        </View>

      </ScrollView>
 
      <Pressable
        style={styles.nextButton}
        onPress={onNext}
      >
      <Text style={styles.nextButtonText}>
      Next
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
    paddingTop: 65,
    paddingBottom: 22,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    paddingTop:90,
  },

  subtitle: {
    fontSize: 19,
    color: '#D8C8E0',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 22,
    padding:10,
  },

  glowTop: {
    position: 'absolute',
    opacity: 0.99,
  },

  glowBottom: {
    position: 'absolute',
    bottom: -height * 0.15,
    left: -width * 0.2,
    width: width * 0.9,
    height: height * 0.4,
    borderRadius: 250,
    backgroundColor: '#71334F',
    opacity: 0.65,
  },

  profileContainer: {
    alignItems: 'center',
    marginBottom: 25,
    padding:7,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  detailBox: {
    height: 52,
    backgroundColor: '#4A4A6A4D',
    borderWidth: 1,
    borderColor: '#666687',
    borderRadius: 11,
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 25,
    marginTop:2,

  },

  detailText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '500',
  },

  addressBox: {
    height: 70,
  },

  nextButton: {
    height: 56,
    backgroundColor: '#55E9F0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:40,
    marginBottom:22,

  },

  buttonPressed: {
    opacity: 0.7,
  },

  nextButtonText: {
    fontSize: 18,
    fontWeight: 'normal',
    color: '#351044',
  },
});

export default DocScreen7;
