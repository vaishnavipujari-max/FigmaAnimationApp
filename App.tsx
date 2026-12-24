import React from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import WelcomeScreen1 from './src/Screens/WelcomeScreen1';
import MobileScreen2 from './src/Screens/MobileScreen2';
import VerifyScreen3 from './src/Screens/VerifyScreen3';
import DocScreen4 from './src/Screens/DocScreen4';
import Screen5 from './src/Screens/Screen5';
import Screen6 from './src/Screens/DocScreen6';
import Screen7 from './src/Screens/DocScreen7';
import Screen8 from './src/Screens/DocScreen8';
import Screen9 from './src/Screens/DocScreen9';
import Screen10 from './src/Screens/DocScreen10';
import Screen11 from './src/Screens/DocScreen11';
import Screen12 from './src/Screens/DocScreen12';

import ScreenSlider from './src/components/ScreenSlider';

const App = () => {
  const renderScreen = (
    screenNumber: number,
    onNext: () => void,
  ): React.ReactNode => {
    switch (screenNumber) {
      case 1:
        return <WelcomeScreen1 onNext={onNext} />;
      case 2:
        return <MobileScreen2 onNext={onNext} />;
      case 3:
        return <VerifyScreen3 onNext={onNext} />;
      case 4:
        return <DocScreen4 onNext={onNext} />;
      case 5:
        return <Screen5 onNext={onNext} />;
      case 6:
        return <Screen6 onNext={onNext} />;
      case 7:
        return <Screen7 onNext={onNext} />;
      case 8:
        return <Screen8 onNext={onNext} />;
      case 9:
        return <Screen9 onNext={onNext} />;
      case 10:
        return <Screen10 onNext={onNext} />;
      case 11:
        return <Screen11 onNext={onNext} />;
      case 12:
        return <Screen12 />;
      default:
        return <WelcomeScreen1 onNext={onNext} />;
    }
  };

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar
        backgroundColor="#210D2E"
        barStyle="light-content"
      />

      <ScreenSlider renderScreen={renderScreen} />
    </GestureHandlerRootView>
  );
};

export default App;