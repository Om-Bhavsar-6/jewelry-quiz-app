export const questions = [
  {
    id: 'occasion',
    question: 'What brings you here today?',
    subtitle: 'Help us understand the special moment',
    options: [
      {
        value: 'engagement',
        label: 'Engagement',
        description: 'The beginning of forever',
        visual: true,
        icon: '💍'
      },
      {
        value: 'gift',
        label: 'Gift',
        description: 'For someone special',
        visual: true,
        icon: '🎁'
      },
      {
        value: 'self-purchase',
        label: 'Self-Purchase',
        description: 'Treating yourself',
        visual: true,
        icon: '✨'
      }
    ],
    skippable: false
  },
  {
    id: 'style',
    question: 'Which style speaks to you?',
    subtitle: 'Your personal aesthetic',
    options: [
      {
        value: 'classic',
        label: 'Classic',
        description: 'Timeless elegance',
        visual: true,
        icon: '👑'
      },
      {
        value: 'modern',
        label: 'Modern',
        description: 'Contemporary & sleek',
        visual: true,
        icon: '⚡'
      },
      {
        value: 'vintage',
        label: 'Vintage',
        description: 'Old-world charm',
        visual: true,
        icon: '🌹'
      },
      {
        value: 'minimalist',
        label: 'Minimalist',
        description: 'Simple & refined',
        visual: true,
        icon: '◇'
      },
      {
        value: 'bold',
        label: 'Bold',
        description: 'Statement pieces',
        visual: true,
        icon: '💎'
      }
    ],
    skippable: false
  },
  {
    id: 'metal',
    question: 'What metal do you prefer?',
    subtitle: 'Choose your favorite finish',
    options: [
      {
        value: 'yellow-gold',
        label: 'Yellow Gold',
        description: 'Warm & traditional',
        visual: true,
        icon: '🟡'
      },
      {
        value: 'white-gold',
        label: 'White Gold',
        description: 'Bright & modern',
        visual: true,
        icon: '⚪'
      },
      {
        value: 'rose-gold',
        label: 'Rose Gold',
        description: 'Romantic & trendy',
        visual: true,
        icon: '🌸'
      },
      {
        value: 'platinum',
        label: 'Platinum',
        description: 'Luxurious & durable',
        visual: true,
        icon: '⭐'
      },
      {
        value: 'silver',
        label: 'Silver',
        description: 'Cool & versatile',
        visual: true,
        icon: '◻️'
      }
    ],
    skippable: false
  },
  {
    id: 'budget',
    question: 'What\'s your comfortable price range?',
    subtitle: 'No judgment, just guidance',
    options: [
      {
        value: 'under-500',
        label: 'Under $500',
        visual: false
      },
      {
        value: '500-1000',
        label: '$500 - $1,000',
        visual: false
      },
      {
        value: '1000-2500',
        label: '$1,000 - $2,500',
        visual: false
      },
      {
        value: '2500-5000',
        label: '$2,500 - $5,000',
        visual: false
      },
      {
        value: '5000-plus',
        label: '$5,000+',
        visual: false
      }
    ],
    skippable: false
  },
  {
    id: 'stone',
    question: 'What type of stone appeals to you?',
    subtitle: 'Optional - skip if unsure',
    options: [
      {
        value: 'diamond',
        label: 'Diamond',
        description: 'Classic & brilliant',
        visual: true,
        icon: '💎'
      },
      {
        value: 'colored-gemstone',
        label: 'Colored Gemstone',
        description: 'Unique & vibrant',
        visual: true,
        icon: '🔮'
      },
      {
        value: 'both',
        label: 'Both',
        description: 'Mix of both',
        visual: true,
        icon: '✨'
      },
      {
        value: 'none',
        label: 'No Stone',
        description: 'Metal only',
        visual: true,
        icon: '⭕'
      }
    ],
    skippable: true
  },
  {
    id: 'timeline',
    question: 'When do you need this?',
    subtitle: 'Optional - helps with recommendations',
    options: [
      {
        value: 'urgent',
        label: 'Urgent',
        description: 'Within 1 week',
        visual: false
      },
      {
        value: 'soon',
        label: 'Soon',
        description: '1-4 weeks',
        visual: false
      },
      {
        value: 'flexible',
        label: 'Flexible',
        description: '1-3 months',
        visual: false
      },
      {
        value: 'browsing',
        label: 'Just Browsing',
        description: 'No rush',
        visual: false
      }
    ],
    skippable: true
  }
]
