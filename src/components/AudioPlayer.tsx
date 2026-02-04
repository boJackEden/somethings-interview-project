import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

interface AudioPlayerProps {
  title: string;
  duration: string;
  uri?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  title,
  duration,
  uri,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Memoize waveform heights so they don't change on re-render
  const waveformHeights = useMemo(
    () => Array.from({ length: 40 }, () => Math.random() * 20 + 5),
    []
  );

  const handlePlayPress = () => {
    setIsPlaying(!isPlaying);
    // TODO: Implement actual audio playback with expo-av
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.audioPlayer}>
        <TouchableOpacity style={styles.playButton} onPress={handlePlayPress}>
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={20}
            color={colors.white}
          />
        </TouchableOpacity>
        <View style={styles.waveformContainer}>
          {waveformHeights.map((height, index) => (
            <View
              key={index}
              style={[
                styles.waveformBar,
                {
                  height,
                  backgroundColor:
                    index < 15 ? colors.primary : colors.primaryLight,
                },
              ]}
            />
          ))}
        </View>
        <Text style={styles.duration}>{duration}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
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
  duration: {
    fontSize: 14,
    color: colors.text.secondary,
    marginLeft: 12,
  },
});

export default AudioPlayer;
