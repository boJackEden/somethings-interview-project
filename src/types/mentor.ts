export interface SharedTrait {
  id: string;
  icon: string;
  iconType: 'ionicon' | 'material' | 'fontawesome';
  text: string;
}

export interface TalkAboutTopic {
  id: string;
  icon: string;
  iconType: 'ionicon' | 'material' | 'fontawesome';
  label: string;
}

export interface SpotifyTrack {
  title: string;
  artist: string;
  albumArt?: string;
}

export interface Mentor {
  id: string;
  name: string;
  profileImage: string;
  tagline: string;
  audioIntro: {
    duration: string;
    uri?: string;
  };
  sharedTraits: SharedTrait[];
  workingOn: string;
  talkAboutTopics: TalkAboutTopic[];
  adviceToYoungerSelf: string;
  listeningTo: SpotifyTrack;
  currentActivity: string;
  weekendActivity: {
    description: string;
    image?: string;
  };
}
