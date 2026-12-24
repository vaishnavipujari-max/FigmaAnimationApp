import React, {useCallback, useRef, useState} from 'react';

import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

type Props = {
  renderScreen: (
    screenNumber: number,
    onNext: () => void,
  ) => React.ReactNode;
};

const TOTAL_SCREENS = 12;

const screenData = Array.from(
  {length: TOTAL_SCREENS},
  (_, index) => index + 1,
);

type PaginationDotProps = {
  index: number;
  width: number;
  scrollX: Animated.SharedValue<number>;
};

const PaginationDot = ({
  index,
  width,
  scrollX,
}: PaginationDotProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];

    return {
      width: interpolate(
        scrollX.value,
        inputRange,
        [6, 22, 6],
        Extrapolation.CLAMP,
      ),

      backgroundColor: interpolateColor(
        scrollX.value,
        inputRange,
        ['#765D8A', '#FFFFFF', '#765D8A'],
      ),
    };
  });

  return (
    <Animated.View
      style={[styles.dot, animatedStyle]}
    />
  );
};

const ScreenSlider = ({renderScreen}: Props) => {
  const {width} = useWindowDimensions();

  const flatListRef = useRef<FlatList<number>>(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentIndexRef = useRef(0);

  const scrollX = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const goToScreen = useCallback(
    (index: number) => {
      const safeIndex = Math.max(
        0,
        Math.min(index, TOTAL_SCREENS - 1),
      );

      currentIndexRef.current = safeIndex;
      setCurrentIndex(safeIndex);

      flatListRef.current?.scrollToOffset({
        offset: safeIndex * width,
        animated: true,
      });
    },
    [width],
  );

  const goNext = useCallback(() => {
    goToScreen(currentIndexRef.current + 1);
  }, [goToScreen]);

  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const newIndex = Math.round(
      event.nativeEvent.contentOffset.x / width,
    );

    currentIndexRef.current = newIndex;
    setCurrentIndex(newIndex);
  };

  const renderItem = ({item}: {item: number}) => {
    return (
      <View style={{width, flex: 1}}>
        {renderScreen(item, goNext)}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={screenData}
        renderItem={renderItem}
        keyExtractor={item => item.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        decelerationRate="fast"
        scrollEventThrottle={16}
        onScroll={scrollHandler}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        initialNumToRender={2}
        windowSize={3}
        removeClippedSubviews={false}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      <View style={styles.pagination}>
        {screenData.map((item, index) => (
          <PaginationDot
            key={item}
            index={index}
            width={width}
            scrollX={scrollX}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#210D2E',
  },

  pagination: {
    position: 'absolute',
    bottom: 15,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  dot: {
    height: 6,
    borderRadius: 10,
  },
});

export default ScreenSlider;