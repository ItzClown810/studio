export const enUS = {
  landing: {
    tagline: 'The dating app for music lovers.',
    createAccountButton: 'Create Account',
    loginButton: 'Log In',
    footer: 'All rights reserved.',
  },
  login: {
    title: 'Welcome Back',
    description: 'Log in to continue your musical journey.',
    form: {
      emailOrPhone: {
        label: 'Email or Phone',
        placeholder: 'Enter your email or phone number'
      },
      password: {
        label: 'Password'
      }
    },
    toast: {
        title: 'Logged In!',
        description: 'Welcome back to Ritmaz.',
    },
    signupPrompt: {
      text: "Don't have an account?",
      link: 'Sign up here',
    },
  },
  signup: {
    title: 'Find Your Rhythm',
    description: 'Create an account to start meeting people who share your musical vibe.',
    form: {
      name: {
        label: 'Name',
        placeholder: 'Enter your name',
      },
      email: {
        label: 'Email',
      },
      password: {
        label: 'Password',
      },
      confirmPassword: {
        label: 'Confirm Password'
      },
      phone: {
        label: 'Phone Number',
        placeholder: 'Your phone number',
        inUse: 'This phone number is already in use.',
      },
      dob: {
        label: 'Date of Birth',
        placeholder: 'Select a date',
      },
      gender: {
        label: 'Gender',
        placeholder: 'Select a gender',
        options: {
            man: 'Man',
            woman: 'Woman',
            nonBinary: 'Non-binary',
        }
      },
      orientation: {
        label: 'Sexual Orientation',
        placeholder: 'Select an orientation',
        options: {
            straight: 'Straight',
            gay: 'Gay',
            lesbian: 'Lesbian',
            bisexual: 'Bisexual',
            asexual: 'Asexual',
            pansexual: 'Pansexual',
            preferNotToSay: 'Prefer not to say',
        }
      },
      relationship: {
          label: 'Looking for',
          description: 'Select up to two.',
          options: {
              longTerm: 'Long-term relationship',
              shortTerm: 'Short-term relationship',
              friendship: 'Friendship',
              casual: 'Something casual',
          }
      },
      playlist: {
        label: 'Favorite Playlist',
        description: 'Share a link to your favorite playlist on Spotify or YouTube Music.',
      },
      favoriteSong: {
        label: 'Favorite Song',
        placeholder: 'What is your go-to song?',
        description: 'The one song you can listen to on repeat.',
      },
      terms: {
        label: 'Accept Terms & Conditions',
        description: 'By continuing, you agree to our',
        link: 'Terms of Service'
      }
    },
    submitButton: 'Create Account',
    loginPrompt: {
      text: 'Already have an account?',
      link: 'Log in here',
    },
    toast: {
      title: 'Welcome aboard!',
      description: 'Your account has been created successfully.',
    },
  },
  nav: {
    discover: 'Discover',
    explore: 'Explore',
    messages: 'Inbox',
    premium: 'Premium',
    profile: 'Profile',
    faq: 'FAQ',
  },
  discover: {
    musicScore: 'Music Score',
    distance: {
      away: 'away',
    },
    swipeLabels: {
      like: 'Like',
      nope: 'Nope',
    },
    noMoreProfiles: {
      title: 'That\'s everyone for today!',
      description: 'You\'ve swiped through all the profiles in your area. Try expanding your filters or check back later.',
      searchAgainButton: 'Search Again',
    },
    likeLimitModal: {
      title: 'Unlock Unlimited Likes!',
      description: 'You\'ve hit your daily like limit. Go Premium to keep swiping.',
      upgradeButton: 'Upgrade to Premium',
      cancelButton: 'Maybe Later',
    },
    adModal: {
      title: 'Quick Break',
      description: 'As a free user, you\'ll see an ad from time to time. Upgrade to remove them!',
      closeButton: 'Close',
    },
    toast: {
      featureComingSoon: {
        title: 'Feature Coming Soon',
        description: 'This feature is still under development. Stay tuned!',
      },
      itsAMatch: {
        title: 'It\'s a Match!',
        description: 'You and Chloe liked each other. Send them a message!',
        action: 'View Matches',
      },
    },
    profile: {
        chatButton: 'Chat',
        interestsTitle: 'Interests',
        playlistsTitle: 'Public Playlists',
        lookingFor: 'Looking for'
    }
  },
  explore: {
    title: 'Explore',
    tabs: {
        online: 'Online',
        moments: 'Moments'
    },
    online: {
        chatButton: 'Chat',
        requestToChatButton: 'Request to Chat',
        requestStatus: {
            pending: 'Pending',
            rejected: 'Rejected',
        }
    },
    noOneOnline: {
        title: 'No One Around',
        description: 'Seems like there\'s no one online matching your filters right now. Expand your search!',
    },
    moments: {
        share: {
            title: 'Share a Moment',
            description: 'Share what you\'re listening to or a cool concert you\'ve been to!',
            button: 'Create Moment',
        },
        likes: 'Likes'
    },
    toast: {
        requestSent: {
            title: 'Request Sent',
            description: (name: string) => `Your chat request has been sent to ${name}.`,
        },
        requestAccepted: {
            title: 'Request Accepted!',
            description: (name: string) => `${name} accepted your chat request.`,
        },
        requestRejected: {
            title: 'Request Rejected',
            description: (name: string) => `${name} rejected your chat request.`,
        }
    }
  },
  inbox: {
    title: 'Inbox',
    tabs: {
      messages: 'Messages',
      matches: 'Matches',
      likes: 'Likes',
      archived: 'Archived'
    },
    noMessages: {
      title: 'No Messages Yet',
      description: 'When you match with someone, your messages will appear here.',
    },
    likes: {
      title: 'See Who Likes You',
      description: 'Upgrade to Premium to see everyone who swiped right on you.',
      unlockButton: 'Unlock Likes',
    },
    archiveModal: {
      title: 'Access Archived Chats',
      description: 'Old chats are archived after 24 hours of inactivity. Get Premium to access them.',
      upgradeButton: 'Upgrade to Premium',
      cancelButton: 'Close',
    },
    noArchived: {
        title: 'No Archived Chats',
        description: 'Chats with over 24 hours of inactivity will appear here.'
    }
  },
  chat: {
    title: 'Chat',
    inputPlaceholder: 'Send a message...',
    toast: {
        icebreakerError: {
            title: 'Error Fetching Icebreaker',
            description: 'Could not generate an icebreaker message. Please try again.',
        }
    }
  },
  premium: {
    title: 'Unlock Ritmaz Premium',
    description: 'Get unlimited features and maximize your chances of finding the perfect match.',
    card: {
        title: 'Premium Benefits',
        description: 'Choose a plan that works best for you.',
    },
    features: {
      unlimitedLikes: {
        title: 'Unlimited Likes',
        description: 'Swipe right to your heart\'s content.',
      },
      seeWhoLikesYou: {
        title: 'See Who Likes You',
        description: 'Get a head start by seeing who\'s already interested.',
      },
      unlimitedRewinds: {
        title: 'Unlimited Rewinds',
        description: 'Go back and change your last swipe.',
      },
      profileBoost: {
        title: 'Monthly Profile Boost',
        description: 'Be one of the top profiles in your area for 30 minutes.'
      },
      noAds: {
        title: 'Ad-Free Experience',
        description: 'Enjoy Ritmaz without any interruptions.'
      },
       archivedChats: {
        title: 'Access Archived Chats',
        description: 'Read and reply to your old conversations.'
      }
    },
    payment: {
        card: 'Pay with Card',
        google: 'Pay with Google Pay',
        apple: 'Pay with Apple Pay',
    },
    alreadyMember: 'You are already a Premium member!',
    terms: 'By subscribing, you agree to our terms of service.',
    backButton: 'Back to Discover',
    toast: {
      welcome: {
        title: 'Welcome to Premium!',
        description: 'You\'ve unlocked all premium features. Enjoy!',
      },
    },
    boost: {
        toast: {
            title: "Boost Activated!",
            description: "Your profile will be shown to more people for the next 30 minutes.",
        }
    },
    cta: 'Upgrade',
    comparison: {
      title: 'Compare Plans',
      feature: 'Feature',
      free: 'Free',
      premium: 'Premium',
      likes: 'Likes',
      likes_free: 'Limited Daily',
      likes_premium: 'Unlimited',
      rewinds: 'Rewinds',
      rewinds_free: 'None',
      rewinds_premium: 'Unlimited',
      see_likes: 'See Who Likes You',
      boost: 'Profile Boost',
      boost_free: 'Not available',
      boost_premium: '1 per month',
      ads: 'Ads',
      ads_free: 'Yes',
      ads_premium: 'None',
      archived: 'Archived Chats'
    }
  },
  profile: {
    editButton: 'Edit Profile',
    settingsButton: 'Settings',
    previewButton: 'Preview',
    interests: 'Interests',
    hobbies: 'Hobbies',
    playlists: 'Public Playlists',
    links: {
      verification: 'Verify Profile',
      notifications: 'Notifications',
    },
    lifestyle: {
        title: 'Lifestyle',
        smoking: {
            label: 'Smoking',
            options: {
                'non-smoker': 'Non-smoker',
                'smoker': 'Smoker',
                'trying-to-quit': 'Trying to quit'
            }
        },
        gym: {
            label: 'Gym',
            options: {
                'regularly': 'Regularly',
                'sometimes': 'Sometimes',
                'never': 'Never'
            }
        },
        social: {
            label: 'Social',
            options: {
                'homebody': 'Homebody',
                'outgoing': 'Outgoing',
                'both': 'A bit of both'
            }
        }
    },
    edit: {
        title: 'Edit Profile',
        saveButton: 'Save Changes',
        saveToast: {
            title: 'Profile Saved',
            description: 'Your changes have been successfully saved.'
        },
        photos: {
            title: 'Your Photos',
            description: (max: number) => `You can add up to ${max} photos. Drag to reorder.`,
            addMore: {
                title: 'Add More!',
                description: (count: number) => `You can add ${count} more photos. Profiles with more photos get more attention.`,
            },
            addPhoto: 'Add Photo',
            tip: 'Tip: Profiles with at least 3 photos get the best results.'
        },
        about: {
            title: 'About Me',
            bio: {
                label: 'Bio',
                placeholder: 'Tell us a little about yourself...'
            },
            job: {
                label: 'Job',
                placeholder: 'e.g. Software Engineer'
            },
            location: {
                label: 'Location',
                placeholder: 'e.g. San Francisco, CA'
            }
        },
        lifestyle: {
            title: 'Lifestyle',
            smoking: {
                label: 'Smoking habits',
                options: {
                    nonSmoker: 'Non-smoker',
                    smoker: 'Smoker',
                    tryingToQuit: 'Trying to quit'
                }
            },
            gym: {
                label: 'Gym habits',
                 options: {
                    regularly: 'Regularly',
                    sometimes: 'Sometimes',
                    never: 'Never'
                }
            },
            social: {
                label: 'Social style',
                 options: {
                    homebody: 'Homebody',
                    outgoing: 'Outgoing',
                    both: 'A bit of both'
                }
            }
        },
        passions: {
            title: 'Passions',
            addButton: 'Add',
            interestsPlaceholder: 'Add an interest (e.g. Indie)',
            hobbiesPlaceholder: 'Add a hobby (e.g. Hiking)',
        },
        music: {
            title: 'Music',
            playlistName: 'Playlist Name',
            playlistUrl: 'Playlist URL',
        },
        location: {
            toast: {
                title: 'Location Detected',
                description: 'We\'ve updated your location.'
            }
        }
    },
    verify: {
        title: 'Verify Profile',
        cardTitle: 'Get Verified',
        cardDescription: 'Get a verification badge by taking a quick photo posing to prove you\'re really you.',
        anotherPoseButton: 'Another Pose',
        camera: {
            requiredTitle: 'Camera Access Required',
            requiredDescription: 'Please allow camera access in your browser settings to verify your profile.',
            requesting: 'Requesting camera access...',
        },
        verifyButton: 'Verify Me',
        toast: {
            notSupported: {
                title: 'Camera Not Supported',
                description: 'Your browser does not support camera access, which is required for verification.',
            },
            denied: {
                title: 'Camera Access Denied',
                description: 'Please enable camera permissions to use this feature.',
            },
            submitted: {
                title: 'Verification Submitted',
                description: 'We are reviewing your photo. You will receive a badge shortly!',
            }
        }
    },
    notifications: {
        title: 'Notifications',
        push: {
            title: 'Push Notifications',
            description: 'Stay updated with real-time alerts on new matches and messages.',
            enable: 'Enable Push Notifications',
        },
        manage: {
            title: 'Manage Notifications',
            newMatches: 'New Matches',
            newMessages: 'New Messages',
        },
        toast: {
            disabled: 'Push notifications disabled.',
            enabled: 'Push notifications enabled!',
            denied: {
                title: 'Notifications Blocked',
                description: 'You need to allow notifications in your system settings.',
            }
        }
    }
  },
  filters: {
    title: 'Filters',
    description: 'Find the perfect person.',
    distanceUnit: {
        label: 'Unit',
        km: 'km',
        mi: 'miles',
    },
    maxDistance: {
      label: 'Maximum Distance',
    },
    ageRange: {
      label: 'Age Range',
    },
    gender: {
        label: 'I\'m looking for',
        placeholder: 'All',
        options: {
            all: 'All',
            woman: 'Woman',
            man: 'Man',
            nonBinary: 'Non-binary',
        }
    },
    orientation: {
        label: 'Orientation',
        placeholder: 'All',
        options: {
            all: 'All',
            straight: 'Straight',
            gay: 'Gay',
            lesbian: 'Lesbian',
            bisexual: 'Bisexual',
            asexual: 'Asexual',
            pansexual: 'Pansexual',
        }
    },
    relationship: {
        label: 'Looking For',
        options: {
            longTerm: 'Long-term relationship',
            shortTerm: 'Short-term relationship',
            friendship: 'Friendship',
            casual: 'Something casual',
        }
    },
    applyButton: 'Apply Filters',
  },
  settings: {
    title: 'Settings',
    language: {
        title: 'Language',
        description: 'Choose the display language of the app.',
        selectLabel: 'Select Language',
        selectPlaceholder: 'Select language',
    }
  },
  faq: {
    title: 'Frequently Asked Questions',
    description: 'Answers to your questions about Ritmaz.',
    questions: {
        q1: {
            question: 'How does the Music Score work?',
            answer: 'Your music score is calculated by comparing your music interests and public playlists with other users. A higher score means higher musical compatibility!',
        },
        q2: {
            question: 'What happens when I run out of daily likes?',
            answer: 'Standard users have a daily limit on "Likes". To get unlimited likes, you can upgrade to Ritmaz Premium.',
        },
        q3: {
            question: 'How do archived chats work?',
            answer: 'Chats that have been inactive for more than 24 hours are automatically archived. Only Premium users can access and reply to their archived chats.',
        },
        q4: {
            question: 'How do I verify my profile?',
            answer: 'Go to your profile and tap "Verify Profile". You\'ll be asked to mimic a simple pose to confirm you are a real person. Verified profiles get a badge.',
        },
    },
    disclaimer: {
        title: 'Disclaimer',
        content: 'Ritmaz is a platform that connects people through their love of music. However, we are not responsible for the actions, behavior, or content shared by users on the platform. We do not conduct criminal background checks on our users. You are solely responsible for your interactions with other users. We encourage you to use caution and exercise your best judgment when interacting with others, both online and offline. Be safe and make smart choices.',
    },
  },
  terms: {
    title: 'Terms of Service',
    lastUpdated: 'Last Updated: December 6, 2025',
    introduction: 'Welcome to Ritmaz! These Terms of Service ("Terms") govern your access to and use of our dating app and services. By accessing or using Ritmaz, you agree to be bound by these Terms.',
    sections: {
      eligibility: {
        title: '1. Eligibility',
        content: 'You must be at least 18 years old to use Ritmaz. By using the app, you represent and warrant that you have the right, authority, and capacity to enter into this agreement and to abide by all of the terms and conditions.',
      },
      userAccounts: {
        title: '2. User Accounts',
        content: 'You are responsible for maintaining the confidentiality of your login credentials, and you are solely responsible for all activities that occur under your account. You agree to immediately notify us of any unauthorized use of your account.',
      },
      userConduct: {
        title: '3. User Conduct',
        content: 'You agree to use Ritmaz in a responsible and respectful manner. You will not use the app to harass, abuse, threaten, or post content that is hateful, defamatory, or otherwise objectionable. You may not impersonate any person or entity.',
      },
      contentOwnership: {
        title: '4. Content Ownership',
        content: 'You retain all ownership rights to the photos, profile information, and other content you post on Ritmaz ("Your Content"). However, you grant us a worldwide, royalty-free license to use, distribute, reproduce, and display Your Content in connection with operating the service.',
      },
      privacy: {
        title: '5. Privacy',
        content: 'Your privacy is important to us. Our Privacy Policy explains how we collect, use, and share your personal information. We encourage you to read it carefully.',
      },
      termination: {
        title: '6. Termination',
        content: 'We may terminate or suspend your account or access to the app at any time, without notice, for any conduct that we believe violates these Terms. You may terminate your account at any time by following the instructions in the app.',
      },
      disclaimers: {
        title: '7. Disclaimers',
        content: 'Ritmaz is provided "as is" without any warranties of any kind. We do not guarantee that the app will always be safe, secure, or error-free, or that the app will always function without disruptions, delays, or imperfections.',
      },
      limitationOfLiability: {
        title: '8. Limitation of Liability',
        content: 'In no event shall Ritmaz be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your access to or use of the app.',
      },
      governingLaw: {
        title: '9. Governing Law',
        content: 'These Terms shall be governed by the laws of the jurisdiction in which our company is registered, without regard to its conflict of law provisions.',
      },
      changesToTerms: {
        title: '10. Changes to Terms',
        content: 'We may modify these Terms from time to time. If we make material changes, we will provide you with notice. Your continued use of the app after the effective date of the revised Terms constitutes your acceptance of the changes.',
      },
    },
    contact: 'If you have any questions about these Terms, please contact us at support@ritmaz.app.',
  }
};

    