import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

const TRAIT_HEIGHT = 55;
const SCROLL_DURATION = 350; // Time to scroll to next trait
const PAUSE_DURATION = 500; // Time to pause on each trait

const MATCHING_TRAITS = [
  'loves music & art',
  'Values alone time',
  'dealing with family stuff',
  'a night owl',
  'enjoys deep friendships',
  'likes to be silly',
  'finds comfort in nature',
  'creative thinker',
];

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onLoadingComplete,
}) => {
  const insets = useSafeAreaInsets();
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scrollAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate progress bar with intermittent pauses
    const animateProgress = () => {
      const steps = [
        { toValue: 0.12, duration: 350 },
        { toValue: 0.12, duration: 200 },
        { toValue: 0.25, duration: 400 },
        { toValue: 0.25, duration: 250 },
        { toValue: 0.4, duration: 350 },
        { toValue: 0.4, duration: 200 },
        { toValue: 0.55, duration: 400 },
        { toValue: 0.55, duration: 250 },
        { toValue: 0.7, duration: 350 },
        { toValue: 0.7, duration: 200 },
        { toValue: 0.85, duration: 400 },
        { toValue: 0.85, duration: 250 },
        { toValue: 1, duration: 350 },
      ];

      const animations = steps.map((step) =>
        Animated.timing(progressAnim, {
          toValue: step.toValue,
          duration: step.duration,
          useNativeDriver: false,
        })
      );

      Animated.sequence(animations).start(() => {
        onLoadingComplete();
      });
    };

    // Animate traits: scroll up, pause, repeat
    const animateTraits = () => {
      const traitAnimations: Animated.CompositeAnimation[] = [];

      // Start with first trait highlighted (pause first)
      traitAnimations.push(Animated.delay(PAUSE_DURATION));

      for (let i = 1; i < MATCHING_TRAITS.length; i++) {
        // Scroll to next trait (scrolling up)
        traitAnimations.push(
          Animated.timing(scrollAnim, {
            toValue: i,
            duration: SCROLL_DURATION,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          })
        );
        // Pause on this trait
        traitAnimations.push(Animated.delay(PAUSE_DURATION));
      }

      Animated.sequence(traitAnimations).start();
    };

    animateProgress();
    animateTraits();
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  // Scroll transform - moves the container UP as we progress
  const translateY = scrollAnim.interpolate({
    inputRange: Array.from({ length: MATCHING_TRAITS.length }, (_, i) => i),
    outputRange: Array.from({ length: MATCHING_TRAITS.length }, (_, i) => -i * TRAIT_HEIGHT),
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* Progress Bar */}
      <View style={[styles.progressContainer, { marginTop: insets.top + 20 }]}>
        <View style={styles.progressBackground}>
          <Animated.View
            style={[
              styles.progressFill,
              { width: progressWidth },
            ]}
          />
        </View>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Just a moment while{'\n'}we find your match...</Text>
      </View>

      {/* Traits Wheel */}
      <View style={styles.traitsWrapper}>
        {/* Top fade gradient */}
        <LinearGradient
          colors={['#F7F5F1', '#F7F5F1', 'rgba(247, 245, 241, 0)']}
          locations={[0, 0.4, 1]}
          style={styles.fadeGradientTop}
          pointerEvents="none"
        />

        {/* Fixed highlight pill in center */}
        <View style={styles.highlightPill} />

        {/* Scrolling traits */}
        <View style={styles.traitsViewport}>
          <Animated.View
            style={[
              styles.traitsContainer,
              { transform: [{ translateY }] },
            ]}
          >
            {MATCHING_TRAITS.map((trait, index) => {
              // Opacity: full when at current position, fades quickly above (so no visible cutoff)
              const opacity = scrollAnim.interpolate({
                inputRange: [
                  index - 1.5,
                  index - 0.8,
                  index,
                  index + 1,
                  index + 2,
                  index + 3,
                ],
                outputRange: [0, 0.15, 1, 0.4, 0.15, 0],
                extrapolate: 'clamp',
              });

              return (
                <Animated.View
                  key={`${trait}-${index}`}
                  style={[
                    styles.traitItem,
                    { opacity },
                  ]}
                >
                  <Text style={styles.traitText}>{trait}</Text>
                </Animated.View>
              );
            })}
          </Animated.View>
        </View>

        {/* Bottom fade gradient */}
        <LinearGradient
          colors={['rgba(247, 245, 241, 0)', '#F7F5F1', '#F7F5F1']}
          locations={[0, 0.6, 1]}
          style={styles.fadeGradientBottom}
          pointerEvents="none"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F1',
  },
  progressContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  progressBackground: {
    height: 4,
    backgroundColor: '#E5E5E5',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.text.primary,
    borderRadius: 2,
  },
  titleContainer: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text.primary,
    lineHeight: 36,
  },
  traitsWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  fadeGradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
    zIndex: 10,
  },
  fadeGradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
    zIndex: 10,
  },
  highlightPill: {
    position: 'absolute',
    width: 230,
    height: 48,
    backgroundColor: colors.white,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    zIndex: 1,
  },
  traitsViewport: {
    height: TRAIT_HEIGHT * 7,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: TRAIT_HEIGHT * 3, // Position first trait in center
    zIndex: 2,
  },
  traitsContainer: {
    alignItems: 'center',
  },
  traitItem: {
    height: TRAIT_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  traitText: {
    fontSize: 17,
    color: colors.text.primary,
    textAlign: 'center',
  },
});

export default LoadingScreen;
