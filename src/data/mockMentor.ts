import { Mentor } from '../types/mentor';

export const mockMentor: Mentor = {
  id: '1',
  name: 'Sam',
  profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  tagline: "We think you'll really click.",
  audioIntro: {
    duration: '0:43',
  },
  sharedTraits: [
    {
      id: '1',
      icon: 'moon-outline',
      iconType: 'ionicon',
      text: 'Are night owls',
    },
    {
      id: '2',
      icon: 'heart-outline',
      iconType: 'ionicon',
      text: 'Value being in nature',
    },
    {
      id: '3',
      icon: 'musical-notes-outline',
      iconType: 'ionicon',
      text: 'Find comfort in music',
    },
    {
      id: '4',
      icon: 'people-outline',
      iconType: 'ionicon',
      text: 'Know what it feels like when family life is complicated',
    },
  ],
  workingOn:
    'Figuring out who I am, managing anxiety, and learning how to ask for help when I need it.',
  talkAboutTopics: [
    {
      id: '1',
      icon: 'camera-outline',
      iconType: 'ionicon',
      label: 'Photography',
    },
    {
      id: '2',
      icon: 'basketball-outline',
      iconType: 'ionicon',
      label: 'Sports',
    },
    {
      id: '3',
      icon: 'restaurant-outline',
      iconType: 'ionicon',
      label: 'I love food / cooking',
    },
    {
      id: '4',
      icon: 'musical-notes-outline',
      iconType: 'ionicon',
      label: 'Music',
    },
  ],
  adviceToYoungerSelf:
    "You don't have to look a certain way to be worthy. You already are.",
  listeningTo: {
    title: "I Love You, I'm Sorry",
    artist: 'Gracie Abrams',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273b29f9e60e02e6a8a7d7e5bea',
  },
  currentActivity:
    'Currently in grad school, studying Psychology, trying to be a grown-up but feel like a kid!',
  weekendActivity: {
    description: "There's a trail that I absolutely love near my home!",
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
  },
};
