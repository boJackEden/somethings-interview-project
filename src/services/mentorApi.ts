import { Mentor } from '../types/mentor';

// Configuration - swap this for a real API endpoint
const API_BASE_URL = ''; // e.g., 'https://api.example.com'
const SIMULATED_DELAY_MS = 800;

// Simulated mentor data (would come from backend in production)
const mockMentorData: Mentor = {
  id: '1',
  name: 'Sam',
  profileImage:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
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
    albumArt:
      'https://i.scdn.co/image/ab67616d0000b273b29f9e60e02e6a8a7d7e5bea',
  },
  currentActivity:
    'Currently in grad school, studying Psychology, trying to be a grown-up but feel like a kid!',
  weekendActivity: {
    description: "There's a trail that I absolutely love near my home!",
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
  },
};

/**
 * Fetches a matched mentor from the API.
 * Currently simulates a network call - swap implementation for production.
 */
export async function fetchMatchedMentor(): Promise<Mentor> {
  // If we have a real API, use it
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/mentors/match`);
    if (!response.ok) {
      throw new Error('Failed to fetch mentor');
    }
    return response.json();
  }

  // Otherwise, simulate network delay and return mock data
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  // Uncomment to test error handling:
  // if (Math.random() < 0.3) {
  //   throw new Error('Network error - please try again');
  // }

  return mockMentorData;
}

/**
 * Fetches a new mentor match (rejects current match).
 * Would typically POST to backend to get a different match.
 */
export async function fetchNewMatch(): Promise<Mentor> {
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/mentors/new-match`, {
      method: 'POST',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch new mentor');
    }
    return response.json();
  }

  // Simulate - just return same data with delay
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
  return mockMentorData;
}

/**
 * Confirms a mentor match.
 */
export async function confirmMatch(mentorId: string): Promise<void> {
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/mentors/${mentorId}/confirm`, {
      method: 'POST',
    });
    if (!response.ok) {
      throw new Error('Failed to confirm match');
    }
    return;
  }

  // Simulate
  await new Promise((resolve) => setTimeout(resolve, 300));
}
