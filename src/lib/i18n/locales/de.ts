export const de = {
  landing: {
    tagline: 'Die Dating-App für Musikliebhaber.',
    createAccountButton: 'Konto erstellen',
    loginButton: 'Anmelden',
    footer: 'Alle Rechte vorbehalten.',
  },
  login: {
    title: 'Willkommen zurück',
    description: 'Melden Sie sich an, um Ihre musikalische Reise fortzusetzen.',
    form: {
      emailOrPhone: {
        label: 'E-Mail oder Telefon',
        placeholder: 'Geben Sie Ihre E-Mail oder Telefonnummer ein'
      },
      password: {
        label: 'Passwort'
      }
    },
    toast: {
        title: 'Angemeldet!',
        description: 'Willkommen zurück bei Ritmaz.',
    },
    signupPrompt: {
      text: "Haben Sie noch kein Konto?",
      link: 'Registrieren Sie sich hier',
    },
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
      confirmPassword: {
        label: 'Passwort bestätigen'
      },
      phone: {
        label: 'Telefonnummer',
        placeholder: 'Ihre Telefonnummer',
        inUse: 'Diese Telefonnummer wird bereits verwendet.',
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
      terms: {
        label: 'Nutzungsbedingungen akzeptieren',
        description: 'Indem Sie fortfahren, stimmen Sie unseren zu',
        link: 'Nutzungsbedingungen'
      }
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
    faq: 'FAQ',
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
      profileBoost: {
        title: 'Monatlicher Profil-Boost',
        description: 'Seien Sie 30 Minuten lang eines der Top-Profile in Ihrer Nähe.'
      },
      noAds: {
        title: 'Werbefreies Erlebnis',
        description: 'Genießen Sie Ritmaz ohne Unterbrechungen.'
      },
       archivedChats: {
        title: 'Zugriff auf archivierte Chats',
        description: 'Lesen und beantworten Sie Ihre alten Gespräche.'
      }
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
    boost: {
        toast: {
            title: "Boost aktiviert!",
            description: "Ihr Profil wird für die nächsten 30 Minuten mehr Leuten gezeigt.",
        }
    },
    cta: 'Upgrade',
    comparison: {
      title: 'Pläne vergleichen',
      feature: 'Funktion',
      free: 'Kostenlos',
      premium: 'Premium',
      likes: 'Likes',
      likes_free: 'Täglich begrenzt',
      likes_premium: 'Unbegrenzt',
      rewinds: 'Rückspulungen',
      rewinds_free: 'Keine',
      rewinds_premium: 'Unbegrenzt',
      see_likes: 'Sehen, wer Sie mag',
      boost: 'Profil-Boost',
      boost_free: 'Nicht verfügbar',
      boost_premium: '1 pro Monat',
      ads: 'Werbung',
      ads_free: 'Ja',
      ads_premium: 'Keine',
      archived: 'Archivierte Chats'
    }
  },
  profile: {
    editButton: 'Profil bearbeiten',
    settingsButton: 'Einstellungen',
    previewButton: 'Vorschau',
    interests: 'Interessen',
    hobbies: 'Hobbys',
    playlists: 'Öffentliche Playlists',
    links: {
      verification: 'Profil verifizieren',
      notifications: 'Benachrichtigungen',
    },
     lifestyle: {
        title: 'Lebensstil',
        smoking: {
            label: 'Rauchen',
            options: {
                'non-smoker': 'Nichtraucher',
                'smoker': 'Raucher',
                'trying-to-quit': 'Versuche aufzuhören'
            }
        },
        gym: {
            label: 'Fitnessstudio',
            options: {
                'regularly': 'Regelmäßig',
                'sometimes': 'Manchmal',
                'never': 'Nie'
            }
        },
        social: {
            label: 'Sozial',
            options: {
                'homebody': 'Häuslich',
                'outgoing': 'Gesellig',
                'both': 'Eine Mischung aus beidem'
            }
        }
    },
    edit: {
        title: 'Profil bearbeiten',
        saveButton: 'Änderungen speichern',
        saveToast: {
            title: 'Profil gespeichert',
            description: 'Ihre Änderungen wurden erfolgreich gespeichert.'
        },
        photos: {
            title: 'Ihre Fotos',
            description: (max: number) => `Sie können bis zu ${max} Fotos hinzufügen. Ziehen Sie sie, um sie neu anzuordnen.`,
            addMore: {
                title: 'Fügen Sie mehr hinzu!',
                description: (count: number) => `Sie können ${count} weitere Fotos hinzufügen. Profile mit mehr Fotos erhalten mehr Aufmerksamkeit.`,
            },
            addPhoto: 'Foto hinzufügen',
            tip: 'Tipp: Profile mit mindestens 3 Fotos erzielen die besten Ergebnisse.'
        },
        about: {
            title: 'Über mich',
            bio: {
                label: 'Bio',
                placeholder: 'Erzählen Sie uns ein wenig über sich...'
            },
            job: {
                label: 'Beruf',
                placeholder: 'z.B. Softwareentwickler'
            },
            location: {
                label: 'Standort',
                placeholder: 'z.B. San Francisco, CA'
            }
        },
        lifestyle: {
            title: 'Lebensstil',
            smoking: {
                label: 'Rauchgewohnheiten',
                options: {
                    nonSmoker: 'Nichtraucher',
                    smoker: 'Raucher',
                    tryingToQuit: 'Versuche aufzuhören'
                }
            },
            gym: {
                label: 'Fitnessstudio-Gewohnheiten',
                 options: {
                    regularly: 'Regelmäßig',
                    sometimes: 'Manchmal',
                    never: 'Nie'
                }
            },
            social: {
                label: 'Sozialverhalten',
                 options: {
                    homebody: 'Häuslich',
                    outgoing: 'Gesellig',
                    both: 'Eine Mischung aus beidem'
                }
            }
        },
        passions: {
            title: 'Leidenschaften',
            addButton: 'Hinzufügen',
            interestsPlaceholder: 'Interesse hinzufügen (z.B. Indie)',
            hobbiesPlaceholder: 'Hobby hinzufügen (z.B. Wandern)',
        },
        music: {
            title: 'Musik',
            playlistName: 'Playlist-Name',
            playlistUrl: 'Playlist-URL',
        },
        location: {
            toast: {
                title: 'Standort erkannt',
                description: 'Wir haben Ihren Standort aktualisiert.'
            }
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
  },
  faq: {
    title: 'Häufig gestellte Fragen',
    description: 'Antworten auf Ihre Fragen zu Ritmaz.',
    questions: {
        q1: {
            question: 'Wie funktioniert der Musik-Score?',
            answer: 'Ihr Musik-Score wird berechnet, indem Ihre Musikinteressen und öffentlichen Playlists mit denen anderer Benutzer verglichen werden. Ein höherer Score bedeutet eine höhere musikalische Kompatibilität!',
        },
        q2: {
            question: 'Was passiert, wenn ich mein tägliches Like-Limit erreiche?',
            answer: 'Standardbenutzer haben ein tägliches Limit an "Likes". Um unbegrenzte Likes zu erhalten, können Sie auf Ritmaz Premium upgraden.',
        },
        q3: {
            question: 'Wie funktionieren archivierte Chats?',
            answer: 'Chats, die länger als 24 Stunden inaktiv waren, werden automatisch archiviert. Nur Premium-Benutzer können auf ihre archivierten Chats zugreifen und diese fortsetzen.',
        },
        q4: {
            question: 'Wie verifiziere ich mein Profil?',
            answer: 'Gehen Sie zu Ihrem Profil und tippen Sie auf "Profil verifizieren". Sie werden aufgefordert, eine einfache Pose nachzuahmen, um zu bestätigen, dass Sie eine echte Person sind. Verifizierte Profile erhalten ein Abzeichen.',
        },
    },
    disclaimer: {
        title: 'Haftungsausschluss',
        content: 'Ritmaz ist eine Plattform, die Menschen durch ihre Liebe zur Musik verbindet. Wir sind jedoch nicht verantwortlich für die Handlungen, das Verhalten oder den Inhalt, den Benutzer auf der Plattform teilen. Wir führen keine kriminellen Hintergrundüberprüfungen unserer Benutzer durch. Sie sind allein verantwortlich für Ihre Interaktionen mit anderen Benutzern. Wir empfehlen Ihnen, Vorsicht walten zu lassen und Ihr bestes Urteilsvermögen bei der Interaktion mit anderen sowohl online als auch offline zu verwenden. Seien Sie sicher und treffen Sie kluge Entscheidungen.',
    },
  },
  terms: {
    title: 'Nutzungsbedingungen',
    lastUpdated: 'Zuletzt aktualisiert: 6. Dezember 2025',
    introduction: 'Willkommen bei Ritmaz! Diese Nutzungsbedingungen ("Bedingungen") regeln Ihren Zugriff auf und Ihre Nutzung unserer Dating-App und Dienste. Indem Sie auf Ritmaz zugreifen oder es nutzen, stimmen Sie zu, an diese Bedingungen gebunden zu sein.',
    sections: {
      eligibility: {
        title: '1. Teilnahmeberechtigung',
        content: 'Sie müssen mindestens 18 Jahre alt sein, um Ritmaz zu nutzen. Durch die Nutzung der App versichern und garantieren Sie, dass Sie das Recht, die Befugnis und die Fähigkeit haben, diesen Vertrag einzugehen und alle Bedingungen einzuhalten.',
      },
      userAccounts: {
        title: '2. Benutzerkonten',
        content: 'Sie sind dafür verantwortlich, die Vertraulichkeit Ihrer Anmeldeinformationen zu wahren, und Sie sind allein verantwortlich für alle Aktivitäten, die unter Ihrem Konto stattfinden. Sie stimmen zu, uns unverzüglich über jede unbefugte Nutzung Ihres Kontos zu informieren.',
      },
      userConduct: {
        title: '3. Benutzerverhalten',
        content: 'Sie stimmen zu, Ritmaz verantwortungsbewusst und respektvoll zu nutzen. Sie werden die App nicht nutzen, um Inhalte zu belästigen, zu missbrauchen, zu bedrohen oder zu veröffentlichen, die hasserfüllt, verleumderisch oder anderweitig anstößig sind. Sie dürfen sich nicht als eine andere Person oder Organisation ausgeben.',
      },
      contentOwnership: {
        title: '4. Inhaltseigentum',
        content: 'Sie behalten alle Eigentumsrechte an den Fotos, Profilinformationen und anderen Inhalten, die Sie auf Ritmaz veröffentlichen ("Ihr Inhalt"). Sie gewähren uns jedoch eine weltweite, gebührenfreie Lizenz zur Nutzung, Verteilung, Reproduktion und Anzeige Ihres Inhalts im Zusammenhang mit dem Betrieb des Dienstes.',
      },
      privacy: {
        title: '5. Datenschutz',
        content: 'Ihre Privatsphäre ist uns wichtig. Unsere Datenschutzrichtlinie erläutert, wie wir Ihre persönlichen Daten erfassen, verwenden und weitergeben. Wir empfehlen Ihnen, sie sorgfältig zu lesen.',
      },
      termination: {
        title: '6. Kündigung',
        content: 'Wir können Ihr Konto oder Ihren Zugang zur App jederzeit ohne Vorankündigung kündigen oder sperren, wenn Sie gegen diese Bedingungen verstoßen. Sie können Ihr Konto jederzeit kündigen, indem Sie den Anweisungen in der App folgen.',
      },
      disclaimers: {
        title: '7. Haftungsausschlüsse',
        content: 'Ritmaz wird "wie besehen" ohne jegliche Gewährleistung zur Verfügung gestellt. Wir garantieren nicht, dass die App immer sicher, geschützt oder fehlerfrei ist oder dass die App immer ohne Unterbrechungen, Verzögerungen oder Mängel funktioniert.',
      },
      limitationOfLiability: {
        title: '8. Haftungsbeschränkung',
        content: 'In keinem Fall haftet Ritmaz für indirekte, zufällige, besondere, Folge- oder Strafschadensersatzansprüche, die sich aus oder im Zusammenhang mit Ihrem Zugang zu oder Ihrer Nutzung der App ergeben.',
      },
      governingLaw: {
        title: '9. Geltendes Recht',
        content: 'Diese Bedingungen unterliegen den Gesetzen der Gerichtsbarkeit, in der unser Unternehmen registriert ist, ohne Rücksicht auf seine Kollisionsnormen.',
      },
      changesToTerms: {
        title: '10. Änderungen der Bedingungen',
        content: 'Wir können diese Bedingungen von Zeit zu Zeit ändern. Wenn wir wesentliche Änderungen vornehmen, werden wir Sie benachrichtigen. Ihre fortgesetzte Nutzung der App nach dem Datum des Inkrafttretens der überarbeiteten Bedingungen stellt Ihre Zustimmung zu den Änderungen dar.',
      },
    },
    contact: 'Wenn Sie Fragen zu diesen Bedingungen haben, kontaktieren Sie uns bitte unter support@ritmaz.app.',
  }
};

    