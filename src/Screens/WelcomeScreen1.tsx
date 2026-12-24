
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Image,
  Dimensions,
  ImageBackground,
  Pressable,
} from 'react-native';

const {width, height} = Dimensions.get('window');

type WelcomeScreen1Props = {
  onNext: () => void;
};

const WelcomeScreen1 = ({onNext}: WelcomeScreen1Props) => {
  return (
    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
         backgroundColor="#9D36B0"
      />

     
      <View style={styles.background} />

     
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <Image
        source={require('../assets/images/toprightcolor.png')}
        style={styles.colorimage}
        resizeMode="contain"
      />

     
      <View style={styles.headingContainer}>

       
        <View style={styles.arrowSpace}>
          <Image
            source={require('../assets/images/pink-arrow.png')}
            style={styles.topArrow}
            resizeMode="contain"
          />
        </View>

       
        <Image
          source={require('../assets/images/food-delivered-fast.png')}
          style={styles.headingImage}
          resizeMode="contain"
        />

      </View>

     
      <ImageBackground
        source={require('../assets/images/bottom-background.png')}
        style={styles.bottomPanel}
        imageStyle={styles.bottomPanelImage}
        resizeMode="cover"
      >

       
        <View style={styles.brandContainer}>

          <Image
            source={require('../assets/images/arrow2.png')}
            style={styles.bottomArrow}
            resizeMode="contain"
          />

          <Text style={styles.brandText}>
            Fasthome
          </Text>

        </View>

      
        <Pressable
          style={styles.button}
          onPress={onNext}
        >
          <Text style={styles.buttonText}>
            Welcome to Fasthome Delivery
          </Text>
        </Pressable>

      </ImageBackground>

    </View>
  );
};

const styles = StyleSheet.create({


  container: {
    flex: 1,
    backgroundColor: '#351044',
  },

  
  background: {
     ...StyleSheet.absoluteFillObject,
    backgroundColor: '#351044',
  },

 
  glowTop: {
    position: 'absolute',
    opacity: 0.99,
  },

 
  colorimage: {
    position: 'absolute',
    width: 250,
    height: 250,
    top: -20,
    left: 197,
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

 
  headingContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: height * 0.12,
  },

  
  arrowSpace: {
    height: height * 0.15,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

 
  topArrow: {
    width: 100,
    height: 90,
  },


  headingImage: {
    width: width * 0.9,
    height: 180,
    alignSelf: 'center',
    marginTop: 20,
  },

  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: height * 0.65,
    alignItems: 'center',
    overflow: 'hidden',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },

  bottomPanelImage: {
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },


  brandContainer: {
    position: 'absolute',
    top: 10,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },


  brandText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
    top: 275,
  },

  
  bottomArrow: {
    width: 60,
    height: 60,
    marginRight: 9,
    top: 275,
  },


  button: {
    position: 'absolute',
    bottom: height * 0.11,
    width: '90%',
    height: 65,
    backgroundColor: '#55E9F0',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

 
  buttonText: {
    fontSize: 21,
    fontWeight: '600',
    color: '#17283A',
  },

});

export default WelcomeScreen1;
