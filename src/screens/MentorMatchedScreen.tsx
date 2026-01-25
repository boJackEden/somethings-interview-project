import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Mentor } from '../types/mentor';
import { colors } from '../theme/colors';

const samProfileImage = require('../assets/images/sam.png');
const backgroundImage1 = require('../assets/images/background-image-1.png');
const backgroundImage2 = require('../assets/images/background-image-2.png');
const backgroundImage3 = require('../assets/images/background-image-3.png');

const { width } = Dimensions.get('window');
const CONTENT_FADE_DELAY = 1500; // 1.5 seconds

interface MentorMatchedScreenProps {
  mentor: Mentor;
  onContinue: () => void;
  onFindNewMatch: () => void;
  onBack: () => void;
}

export const MentorMatchedScreen: React.FC<MentorMatchedScreenProps> = ({
  mentor,
  onContinue,
  onFindNewMatch,
  onBack,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const insets = useSafeAreaInsets();
  const contentOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in content after delay
    const timer = setTimeout(() => {
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, CONTENT_FADE_DELAY);

    return () => clearTimeout(timer);
  }, []);

  const renderAudioPlayer = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Why i became a mentor...</Text>
      <View style={styles.audioPlayer}>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => setIsPlaying(!isPlaying)}
        >
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={20}
            color={colors.white}
          />
        </TouchableOpacity>
        <View style={styles.waveformContainer}>
          {/* Simplified waveform visualization */}
          {Array.from({ length: 40 }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.waveformBar,
                {
                  height: Math.random() * 20 + 5,
                  backgroundColor: index < 15 ? colors.primary : colors.primaryLight,
                },
              ]}
            />
          ))}
        </View>
        <Text style={styles.audioDuration}>{mentor.audioIntro.duration}</Text>
      </View>
    </View>
  );

  const renderSharedTraits = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>We both...</Text>
      {mentor.sharedTraits.map((trait) => (
        <View key={trait.id} style={styles.traitRow}>
          <Ionicons
            name={trait.icon as any}
            size={20}
            color={colors.text.secondary}
            style={styles.traitIcon}
          />
          <Text style={styles.traitText}>{trait.text}</Text>
        </View>
      ))}
    </View>
  );

  const renderWorkingOn = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>What i'm working on...</Text>
      <Text style={styles.bodyText}>{mentor.workingOn}</Text>
    </View>
  );

  const renderTalkAbout = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Things we can talk about...</Text>
      <View style={styles.topicsContainer}>
        {mentor.talkAboutTopics.map((topic) => (
          <View key={topic.id} style={styles.topicChip}>
            <Ionicons
              name={topic.icon as any}
              size={16}
              color={colors.text.secondary}
              style={styles.topicChipIcon}
            />
            <Text style={styles.topicLabel}>{topic.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderAdvice = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Advice to my younger self</Text>
      <Text style={styles.bodyText}>{mentor.adviceToYoungerSelf}</Text>
    </View>
  );

  const renderListeningTo = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>What i'm listening to...</Text>
      <View style={styles.spotifyCard}>
        <Image
          source={{
            uri: mentor.listeningTo.albumArt || 'https://via.placeholder.com/60',
          }}
          style={styles.albumArt}
        />
        <View style={styles.songInfo}>
          <Text style={styles.songTitle}>{mentor.listeningTo.title}</Text>
          <Text style={styles.artistName}>{mentor.listeningTo.artist}</Text>
        </View>
        <View style={styles.spotifyBadge}>
          <Ionicons name={'logo-spotify' as any} size={16} color={colors.spotify.green} style={styles.spotifyIcon} />
          <Text style={styles.spotifyText}>Spotify</Text>
        </View>
      </View>
    </View>
  );

  const renderCurrentActivity = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>What i'm up to...</Text>
      <Text style={styles.bodyText}>{mentor.currentActivity}</Text>
    </View>
  );

  const renderWeekendActivity = () => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>My weekends look like</Text>
      <Text style={styles.bodyText}>{mentor.weekendActivity.description}</Text>
      {mentor.weekendActivity.image && (
        <Image
          source={{ uri: mentor.weekendActivity.image }}
          style={styles.weekendImage}
        />
      )}
    </View>
  );

  const renderFindNewMatch = () => (
    <View style={styles.findNewMatchContainer}>
      <Text style={styles.notRightMatchText}>Not the right match?</Text>
      <Text style={styles.findSomeoneText}>We can find someone new</Text>
      <TouchableOpacity onPress={onFindNewMatch}>
        <Text style={styles.findNewMatchLink}>Find new match</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 8 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Background decorative images - scroll with content */}
        <Image source={backgroundImage1} style={styles.bgImage1} />
        <Image source={backgroundImage2} style={styles.bgImage2} />
        <Image source={backgroundImage3} style={styles.bgImage3} />

        {/* Header */}
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Ionicons name="chevron-back" size={28} color={colors.text.primary} />
        </TouchableOpacity>

        {/* Profile Header - Title and Subtitle always visible */}
        <View style={styles.profileHeader}>
          <Text style={styles.meetTitle}>Meet {mentor.name}</Text>
          <Text style={styles.tagline}>{mentor.tagline}</Text>

          {/* Profile Image and Content fade in after delay */}
          <Animated.View style={{ opacity: contentOpacity }}>
            <Image
              source={samProfileImage}
              style={styles.profileImage}
            />
          </Animated.View>
        </View>

        {/* Content Sections - fade in after delay */}
        <Animated.View style={{ opacity: contentOpacity }}>
          {renderAudioPlayer()}
          {renderSharedTraits()}
          {renderWorkingOn()}
          {renderTalkAbout()}
          {renderAdvice()}
          {renderListeningTo()}
          {renderCurrentActivity()}
          {renderWeekendActivity()}
          {renderFindNewMatch()}
        </Animated.View>
      </ScrollView>

      {/* Bottom Gradient and Continue Button - fade in after delay */}
      <Animated.View style={[styles.bottomWrapper, { opacity: contentOpacity, paddingBottom: insets.bottom + 16 }]}>
        <LinearGradient
          colors={['rgba(247, 245, 241, 0)', '#F7F5F1']}
          locations={[0, 0.5]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        <View style={styles.bottomContainer}>
          <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#F7F5F1',
  },
  bgImage1: {
    position: 'absolute',
    top: 200,
    right: -80,
    width: 300,
    height: 300,
    resizeMode: 'contain',
    zIndex: -1,
  },
  bgImage2: {
    position: 'absolute',
    top: 900,
    left: -80,
    width: 250,
    height: 250,
    resizeMode: 'contain',
    zIndex: -1,
  },
  bgImage3: {
    position: 'absolute',
    top: 1600,
    left: -60,
    width: 320,
    height: 320,
    resizeMode: 'contain',
    zIndex: -1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginTop: 8,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  meetTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 16,
    color: colors.text.secondary,
    marginBottom: 20,
  },
  profileImage: {
    width: width / 2,
    height: width / 2,
    borderRadius: width / 4,
    borderWidth: 4,
    borderColor: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
  // Audio Player Styles
  audioPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  waveformContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
  },
  waveformBar: {
    width: 3,
    borderRadius: 2,
    marginRight: 2,
  },
  audioDuration: {
    fontSize: 14,
    color: colors.text.secondary,
    marginLeft: 12,
  },
  // Shared Traits Styles
  traitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  traitIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  traitText: {
    flex: 1,
    fontSize: 15,
    color: colors.text.primary,
    lineHeight: 22,
  },
  // Body Text
  bodyText: {
    fontSize: 15,
    color: colors.text.primary,
    lineHeight: 22,
  },
  // Topics Styles
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  topicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  topicChipIcon: {
    marginRight: 6,
  },
  topicLabel: {
    fontSize: 14,
    color: colors.text.primary,
  },
  // Spotify Card Styles
  spotifyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 12,
  },
  albumArt: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  songInfo: {
    flex: 1,
    marginLeft: 12,
  },
  songTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  artistName: {
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
  spotifyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spotifyIcon: {
    marginRight: 4,
  },
  spotifyText: {
    fontSize: 12,
    color: colors.white,
  },
  // Weekend Image
  weekendImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginTop: 12,
  },
  // Find New Match
  findNewMatchContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  notRightMatchText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
  },
  findSomeoneText: {
    fontSize: 14,
    color: colors.text.secondary,
    width: '100%',
  },
  findNewMatchLink: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
    textDecorationLine: 'underline',
    position: 'absolute',
    right: 0,
    top: -20,
  },
  // Bottom Container
  bottomWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 50,
  },
  bottomContainer: {
    paddingHorizontal: 20,
  },
  continueButton: {
    backgroundColor: colors.text.primary,
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MentorMatchedScreen;
