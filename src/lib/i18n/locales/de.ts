export const de = {
  landing: {
    tagline: 'Die Dating-App für Musikliebhaber.',
    createAccountButton: 'Konto erstellen',
    loginButton: 'Anmelden',
    footer: 'Alle Rechte vorbehalten.',
  },
  signup: {
    title: 'Finden Sie Ihren Rhythmus',
    description: 'Erstellen Sie ein Konto, um Leute zu treffen, die Ihre musikalische Stimmung teilen.',
    form: {
      name: {
        label: 'Name',
        placeholder: 'Geben Sie Ihren Namen ein',
      },
      email: {
        label: 'E-Mail',
      },
      password: {
        label: 'Passwort',
      },
      dob: {
        label: 'Geburtsdatum',
        placeholder: 'Wählen Sie ein Datum',
      },
      gender: {
        label: 'Geschlecht',
        placeholder: 'Wählen Sie ein Geschlecht',
        options: {
          man: 'Mann',
          woman: 'Frau',
          nonBinary: 'Nicht-binär',
        }
      },
      orientation: {
        label: 'Sexuelle Orientierung',
        placeholder: 'Wählen Sie eine Orientierung',
        options: {
            straight: 'Heterosexuell',
            gay: 'Schwul',
            lesbian: 'Lesbisch',
            bisexual: 'Bisexuell',
            asexual: 'Asexuell',
            pansexual: 'Pansexuell',
            preferNotToSay: 'Möchte ich nicht sagen',
        }
      },
      relationship: {
        label: 'Ich suche nach',
        description: 'Wählen Sie bis zu zwei aus.',
        options: {
            longTerm: 'Langzeitbeziehung',
            shortTerm: 'Kurzzeitbeziehung',
            friendship: 'Freundschaft',
            casual: 'Etwas Lockeres',
        }
      },
      playlist: {
        label: 'Lieblings-Playlist',
        description: 'Teilen Sie einen Link zu Ihrer Lieblings-Playlist auf Spotify oder YouTube Music.',
      },
      favoriteSong: {
        label: 'Lieblingslied',
        placeholder: 'Was ist Ihr Lieblingslied?',
        description: 'Das Lied, das Sie immer wieder hören können.',
      },
    },
    submitButton: 'Konto erstellen',
    loginPrompt: {
      text: 'Haben Sie bereits ein Konto?',
      link: 'Melden Sie sich hier an',
    },
    toast: {
      title: 'Willkommen an Bord!',
      description: 'Ihr Konto wurde erfolgreich erstellt.',
    },
  },
  nav: {
    discover: 'Entdecken',
    explore: 'Erkunden',
    messages: 'Posteingang',
    premium: 'Premium',
    profile: 'Profil',
  },
  discover: {
    musicScore: 'Musik-Score',
    distance: {
      away: 'entfernt',
    },
    swipeLabels: {
      like: 'Gefällt mir',
      nope: 'Nö',
    },
    noMoreProfiles: {
      title: 'Das war\'s für heute!',
      description: 'Sie haben alle Profile in Ihrer Nähe durchgesehen. Versuchen Sie, Ihre Filter zu erweitern oder kommen Sie später wieder.',
      searchAgainButton: 'Erneut suchen',
    },
    likeLimitModal: {
      title: 'Unbegrenzte Likes freischalten!',
      description: 'Sie haben Ihr tägliches Like-Limit erreicht. Holen Sie sich Premium, um weiter zu swipen.',
      upgradeButton: 'Auf Premium upgraden',
      cancelButton: 'Vielleicht später',
    },
    adModal: {
      title: 'Kurze Pause',
      description: 'Als Free-Nutzer sehen Sie gelegentlich eine Anzeige. Upgraden Sie, um sie zu entfernen!',
      closeButton: 'Schließen',
    },
    toast: {
      featureComingSoon: {
        title: 'Funktion bald verfügbar',
        description: 'Diese Funktion befindet sich noch in der Entwicklung. Bleiben Sie dran!',
      },
      itsAMatch: {
        title: 'Es ist ein Match!',
        description: 'Sie und Chloe mögen sich gegenseitig. Senden Sie eine Nachricht!',
        action: 'Matches anzeigen',
      },
    },
    profile: {
        chatButton: 'Chat',
        interestsTitle: 'Interessen',
        playlistsTitle: 'Öffentliche Playlists',
        lookingFor: 'Ich suche nach'
    }
  },
  explore: {
    title: 'Erkunden',
    tabs: {
        online: 'Online',
        moments: 'Momente'
    },
    online: {
        chatButton: 'Chat',
        requestToChatButton: 'Chat anfragen',
        requestStatus: {
            pending: 'Ausstehend',
            rejected: 'Abgelehnt',
        }
    },
    noOneOnline: {
        title: 'Niemand in der Nähe',
        description: 'Es scheint, als wäre gerade niemand online, der Ihren Filtern entspricht. Erweitern Sie Ihre Suche!',
    },
    moments: {
        share: {
            title: 'Teilen Sie einen Moment',
            description: 'Teilen Sie, was Sie gerade hören oder auf einem Konzert gesehen haben!',
            button: 'Moment erstellen',
        },
        likes: 'Likes'
    },
    toast: {
        requestSent: {
            title: 'Anfrage gesendet',
            description: (name: string) => `Ihre Chat-Anfrage wurde an ${name} gesendet.`,
        },
        requestAccepted: {
            title: 'Anfrage angenommen!',
            description: (name: string) => `${name} hat Ihre Chat-Anfrage angenommen.`,
        },
        requestRejected: {
            title: 'Anfrage abgelehnt',
            description: (name: string) => `${name} hat Ihre Chat-Anfrage abgelehnt.`,
        }
    }
  },
  inbox: {
    title: 'Posteingang',
    tabs: {
      messages: 'Nachrichten',
      matches: 'Matches',
      likes: 'Likes',
      archived: 'Archiviert'
    },
    noMessages: {
      title: 'Keine Nachrichten',
      description: 'Wenn Sie mit jemandem matchen, erscheinen Ihre Nachrichten hier.',
    },
    likes: {
      title: 'Sehen Sie, wer Sie mag',
      description: 'Upgraden Sie auf Premium, um alle zu sehen, die nach rechts gewischt haben.',
      unlockButton: 'Likes freischalten',
    },
    archiveModal: {
      title: 'Zugriff auf archivierte Chats',
      description: 'Alte Chats werden nach 24 Stunden Inaktivität archiviert. Holen Sie sich Premium, um darauf zuzugreifen.',
      upgradeButton: 'Auf Premium upgraden',
      cancelButton: 'Schließen',
    },
    noArchived: {
        title: 'Keine archivierten Chats',
        description: 'Chats mit mehr als 24 Stunden Inaktivität erscheinen hier.'
    }
  },
  chat: {
    title: 'Chat',
    inputPlaceholder: 'Senden Sie eine Nachricht...',
    toast: {
        icebreakerError: {
            title: 'Fehler beim Abrufen des Eisbrechers',
            description: 'Konnte keine Eisbrecher-Nachricht generieren. Bitte versuchen Sie es erneut.',
        }
    }
  },
  premium: {
    title: 'Ritmaz Premium freischalten',
    description: 'Erhalten Sie unbegrenzte Funktionen und maximieren Sie Ihre Chancen, den perfekten Partner zu finden.',
    card: {
        title: 'Premium-Vorteile',
        description: 'Wählen Sie einen Plan, der für Sie am besten geeignet ist.',
    },
    features: {
      unlimitedLikes: {
        title: 'Unbegrenzte Likes',
        description: 'Swipen Sie nach Herzenslust nach rechts.',
      },
      seeWhoLikesYou: {
        title: 'Sehen Sie, wer Sie mag',
        description: 'Erhalten Sie einen Vorsprung, indem Sie sehen, wer bereits an Ihnen interessiert ist.',
      },
      unlimitedRewinds: {
        title: 'Unbegrenzte Rückspulungen',
        description: 'Gehen Sie zurück und ändern Sie Ihren letzten Swipe.',
      },
    },
    payment: {
        card: 'Mit Karte bezahlen',
        google: 'Mit Google Pay bezahlen',
        apple: 'Mit Apple Pay bezahlen',
    },
    alreadyMember: 'Sie sind bereits Premium-Mitglied!',
    terms: 'Mit dem Abonnieren stimmen Sie unseren Nutzungsbedingungen zu.',
    backButton: 'Zurück zum Entdecken',
    toast: {
      welcome: {
        title: 'Willkommen bei Premium!',
        description: 'Sie haben alle Premium-Funktionen freigeschaltet. Viel Spaß!',
      },
    },
    cta: 'Upgrade'
  },
  profile: {
    editButton: 'Profil bearbeiten',
    settingsButton: 'Einstellungen',
    interests: 'Interessen',
    playlists: 'Öffentliche Playlists',
    links: {
      verification: 'Profil verifizieren',
      notifications: 'Benachrichtigungen',
    },
    edit: {
        title: 'Profil bearbeiten',
        photos: {
            title: 'Ihre Fotos',
            description: (max: number) => `Sie können bis zu ${max} Fotos hinzufügen. Ziehen Sie sie, um sie neu anzuordnen.`,
            addMore: {
                title: 'Fügen Sie mehr hinzu!',
                description: (count: number) => `Sie können ${count} weitere Fotos hinzufügen. Profile mit mehr Fotos erhalten mehr Aufmerksamkeit.`,
            },
            addPhoto: 'Foto hinzufügen',
            tip: 'Tipp: Profile mit mindestens 3 Fotos erzielen die besten Ergebnisse.'
        }
    },
    verify: {
        title: 'Profil verifizieren',
        cardTitle: 'Lassen Sie sich verifizieren',
        cardDescription: 'Erhalten Sie ein Verifizierungsabzeichen, indem Sie ein kurzes Foto-Posing machen, um zu beweisen, dass Sie es wirklich sind.',
        anotherPoseButton: 'Andere Pose',
        camera: {
            requiredTitle: 'Kamerazugriff erforderlich',
            requiredDescription: 'Bitte erlauben Sie den Kamerazugriff in Ihren Browsereinstellungen, um Ihr Profil zu verifizieren.',
            requesting: 'Kamerazugriff wird angefordert...',
        },
        verifyButton: 'Mich verifizieren',
        toast: {
            notSupported: {
                title: 'Kamera nicht unterstützt',
                description: 'Ihr Browser unterstützt keinen Kamerazugriff, der für die Verifizierung erforderlich ist.',
            },
            denied: {
                title: 'Kamerazugriff verweigert',
                description: 'Bitte aktivieren Sie die Kameraberechtigung, um diese Funktion zu nutzen.',
            },
            submitted: {
                title: 'Verifizierung eingereicht',
                description: 'Wir prüfen Ihr Foto. Sie erhalten in Kürze ein Abzeichen!',
            }
        }
    },
    notifications: {
        title: 'Benachrichtigungen',
        push: {
            title: 'Push-Benachrichtigungen',
            description: 'Bleiben Sie mit Echtzeit-Updates über neue Matches und Nachrichten auf dem Laufenden.',
            enable: 'Push-Benachrichtigungen aktivieren',
        },
        manage: {
            title: 'Benachrichtigungen verwalten',
            newMatches: 'Neue Matches',
            newMessages: 'Neue Nachrichten',
        },
        toast: {
            disabled: 'Push-Benachrichtigungen deaktiviert.',
            enabled: 'Push-Benachrichtigungen aktiviert!',
            denied: {
                title: 'Benachrichtigungen blockiert',
                description: 'Sie müssen Benachrichtigungen in Ihren Systemeinstellungen zulassen.',
            }
        }
    }
  },
  filters: {
    title: 'Filter',
    description: 'Finden Sie die perfekte Person.',
    distanceUnit: {
        label: 'Einheit',
        km: 'km',
        mi: 'Meilen',
    },
    maxDistance: {
      label: 'Maximale Entfernung',
    },
    ageRange: {
      label: 'Altersspanne',
    },
    gender: {
        label: 'Ich suche nach',
        placeholder: 'Alle',
        options: {
            all: 'Alle',
            woman: 'Frau',
            man: 'Mann',
            nonBinary: 'Nicht-binär',
        }
    },
    orientation: {
        label: 'Orientierung',
        placeholder: 'Alle',
        options: {
            all: 'Alle',
            straight: 'Heterosexuell',
            gay: 'Schwul',
            lesbian: 'Lesbisch',
            bisexual: 'Bisexuell',
            asexual: 'Asexuell',
            pansexual: 'Pansexuell',
        }
    },
    relationship: {
        label: 'Ich suche nach',
        options: {
            longTerm: 'Langzeitbeziehung',
            shortTerm: 'Kurzzeitbeziehung',
            friendship: 'Freundschaft',
            casual: 'Etwas Lockeres',
        }
    },
    applyButton: 'Filter anwenden',
  },
  settings: {
    title: 'Einstellungen',
    language: {
        title: 'Sprache',
        description: 'Wählen Sie die Anzeigesprache der App.',
        selectLabel: 'Sprache auswählen',
        selectPlaceholder: 'Sprache auswählen',
    }
  }
};
