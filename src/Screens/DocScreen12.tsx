
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';

const trips = [
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
  {
    name: 'Johns Sen',
    address: '37 Street, Blank Apartments, Leeds, London',
    amount: '$190',
  },
];

const DocScreen12 = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#21132F"
        barStyle="light-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>
            ➤ <Text style={styles.logoText}>asthome</Text>
          </Text>

      <Image
            source={require('../assets/images/Menu.png')}
            style={styles.menuImage}
            resizeMode="contain"
        />
        </View>

        {/* Today's Collection */}
        <View style={styles.collectionCard}>
          <Text style={styles.cardHeading}>
            Today's Collection
          </Text>

          <View style={styles.line} />

          <Text style={styles.collectionAmount}>
            $ 4000
          </Text>
        </View>

        {/* Cash Card */}
        <View style={styles.cashCard}>
          <Image
            source={require('../assets/images/imageS12.png')}
            style={styles.moneyImage}
            resizeMode="contain"
          />

          <View style={styles.cashTextContainer}>
            <Text style={styles.cashTitle}>Cash</Text>
            <Text style={styles.cashAmount}>$2000</Text>
          </View>
        </View>

        {/* Distance Travel */}
        <View style={styles.distanceCard}>
          <View style={styles.distanceHeader}>
            <Text style={styles.distanceTitle}>
              Distance Travel
            </Text>

            <Image
              source={require('../assets/images/image2_S12.png')}
              style={styles.scooterImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.line} />

          <Text style={styles.distanceAmount}>
            7.0 Miles
          </Text>
        </View>

        {/* Total Trips */}
        <Text style={styles.totalTripsTitle}>
          Total Trips
        </Text>

        {trips.map((trip, index) => (
          <View key={index} style={styles.tripCard}>
            <View style={styles.tripHeader}>
              <Text style={styles.tripName}>
                {trip.name}
              </Text>

              <Text style={styles.tripAmount}>
                {trip.amount}
              </Text>
            </View>

            <Text style={styles.tripLabel}>
              Delivered To
            </Text>

            <Text style={styles.tripAddress}>
              {trip.address}
            </Text>

            <View style={styles.tripDivider} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default DocScreen12;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#210D2E',
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 35,
    paddingHorizontal: 5,
   
  },

  logo: {
    color: '#A99FB8',
    fontSize: 40,
    fontWeight:'bold',
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  menuIcon: {
    color: '#FFFFFF',
    fontSize: 27,
  },
  menuImage: {
  width: 20,
  height: 20,
  left:90,
  tintColor: '#FFFFFF',
},

  collectionCard: {
    backgroundColor: '#180523',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 25,
  },

  cardHeading: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  line: {
    height: 3,
    backgroundColor: '#FFFFFF',
    width: '100%',
    marginTop: 13,
    marginBottom: 13,
    borderRadius: 5,
  },

  collectionAmount: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },

  // Cash Card
  cashCard: {
    backgroundColor: '#180523',
    width: '60%',
    height: 120,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
   position: 'relative',
    marginBottom: 20,
    padding:50,
    marginRight:50,
  },

  moneyImage: {
    position: 'absolute',
    width: 76,
    height: 76,
    left:140,
    top:-35,
  },

  cashTextContainer: {
    marginLeft:15,
    alignItems: 'center',
    justifyContent:'center',
    transform: [{translateX: -10}],
  },

  cashTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '600',
  },

  cashAmount: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 4,
  },

  // Distance Card
  distanceCard: {
    backgroundColor: '#180523',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },

  distanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  distanceTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  scooterImage: {
    position: 'absolute',
    resizeMode: 'contain',
    right: -35,
    width: 120,
    height: 100,
    top:-55,
    left:245,
  },

  distanceAmount: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // Total Trips
  totalTripsTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  tripCard: {
    backgroundColor: '#351044',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  tripName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  tripAmount: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  tripLabel: {
    color: '#D5C6DF',
    fontSize: 11,
    marginTop: 8,
  },

  tripAddress: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 4,
  },

  tripDivider: {
    height: 1,
    backgroundColor: '#FFFFFF',
    marginTop: 15,
  },
});

