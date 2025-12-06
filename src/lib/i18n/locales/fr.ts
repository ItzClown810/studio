export const fr = {
  landing: {
    tagline: 'L\'application de rencontres pour les amateurs de musique.',
    createAccountButton: 'Créer un compte',
    loginButton: 'Se connecter',
    footer: 'Tous droits réservés.',
  },
  signup: {
    title: 'Trouvez votre rythme',
    description: 'Créez un compte pour commencer à rencontrer des personnes qui partagent votre ambiance musicale.',
    form: {
      name: {
        label: 'Nom',
        placeholder: 'Entrez votre nom',
      },
      email: {
        label: 'E-mail',
      },
      password: {
        label: 'Mot de passe',
      },
      dob: {
        label: 'Date de naissance',
        placeholder: 'Sélectionnez une date',
      },
      gender: {
        label: 'Genre',
        placeholder: 'Sélectionnez un genre',
        options: {
          man: 'Homme',
          woman: 'Femme',
          nonBinary: 'Non-binaire',
        }
      },
      orientation: {
        label: 'Orientation sexuelle',
        placeholder: 'Sélectionnez une orientation',
        options: {
            straight: 'Hétérosexuel(le)',
            gay: 'Gay',
            lesbian: 'Lesbienne',
            bisexual: 'Bisexuel(le)',
            asexual: 'Asexuel(le)',
            pansexual: 'Pansexuel(le)',
            preferNotToSay: 'Je préfère ne pas le dire',
        }
      },
       relationship: {
        label: 'Je cherche',
        description: 'Sélectionnez jusqu\'à deux options.',
        options: {
            longTerm: 'Relation à long terme',
            shortTerm: 'Relation à court terme',
            friendship: 'Amitié',
            casual: 'Quelque chose de décontracté',
        }
      },
      playlist: {
        label: 'Playlist préférée',
        description: 'Partagez un lien vers votre playlist préférée sur Spotify ou YouTube Music.',
      },
      favoriteSong: {
        label: 'Chanson préférée',
        placeholder: 'Quelle est votre chanson fétiche ?',
        description: 'La chanson que vous pouvez écouter en boucle.',
      },
      terms: {
        label: 'Accepter les conditions d\'utilisation',
        description: 'En continuant, vous acceptez nos',
        link: 'Conditions d\'utilisation'
      }
    },
    submitButton: 'Créer un compte',
    loginPrompt: {
      text: 'Vous avez déjà un compte ?',
      link: 'Connectez-vous ici',
    },
    toast: {
      title: 'Bienvenue à bord !',
      description: 'Votre compte a été créé avec succès.',
    },
  },
  nav: {
    discover: 'Découvrir',
    explore: 'Explorer',
    messages: 'Boîte de réception',
    premium: 'Premium',
    profile: 'Profil',
    faq: 'FAQ',
  },
  discover: {
    musicScore: 'Score musical',
    distance: {
      away: 'de distance',
    },
    swipeLabels: {
      like: 'J\'aime',
      nope: 'Non',
    },
    noMoreProfiles: {
      title: 'C\'est tout pour aujourd\'hui !',
      description: 'Vous avez parcouru tous les profils de votre région. Essayez d\'élargir vos filtres ou revenez plus tard.',
      searchAgainButton: 'Rechercher à nouveau',
    },
    likeLimitModal: {
      title: 'Débloquez les Likes illimités !',
      description: 'Vous avez atteint votre limite quotidienne de likes. Passez à Premium pour continuer à swiper.',
      upgradeButton: 'Passer à Premium',
      cancelButton: 'Peut-être plus tard',
    },
    adModal: {
      title: 'Petite pause',
      description: 'En tant qu\'utilisateur gratuit, vous verrez une publicité de temps en temps. Passez à Premium pour les supprimer !',
      closeButton: 'Fermer',
    },
    toast: {
      featureComingSoon: {
        title: 'Fonctionnalité bientôt disponible',
        description: 'Cette fonctionnalité est encore en développement. Restez à l\'écoute !',
      },
      itsAMatch: {
        title: 'C\'est un Match !',
        description: 'Vous et Chloé vous plaisez mutuellement. Envoyez-lui un message !',
        action: 'Voir les Matchs',
      },
    },
    profile: {
        chatButton: 'Discuter',
        interestsTitle: 'Intérêts',
        playlistsTitle: 'Playlists publiques',
        lookingFor: 'Je cherche'
    }
  },
  explore: {
    title: 'Explorer',
    tabs: {
        online: 'En ligne',
        moments: 'Moments'
    },
    online: {
        chatButton: 'Discuter',
        requestToChatButton: 'Demander à discuter',
        requestStatus: {
            pending: 'En attente',
            rejected: 'Rejeté',
        }
    },
    noOneOnline: {
        title: 'Personne dans le coin',
        description: 'Il semble que personne ne corresponde à vos filtres en ce moment. Élargissez votre recherche !',
    },
    moments: {
        share: {
            title: 'Partagez un moment',
            description: 'Partagez ce que vous écoutez ou un super concert où vous êtes allé !',
            button: 'Créer un moment',
        },
        likes: 'J\'aime'
    },
    toast: {
        requestSent: {
            title: 'Demande envoyée',
            description: (name: string) => `Votre demande de discussion a été envoyée à ${name}.`,
        },
        requestAccepted: {
            title: 'Demande acceptée !',
            description: (name: string) => `${name} a accepté votre demande de discussion.`,
        },
        requestRejected: {
            title: 'Demande rejetée',
            description: (name: string) => `${name} a rejeté votre demande de discussion.`,
        }
    }
  },
  inbox: {
    title: 'Boîte de réception',
    tabs: {
      messages: 'Messages',
      matches: 'Matchs',
      likes: 'Likes',
      archived: 'Archivés'
    },
    noMessages: {
      title: 'Aucun message pour le moment',
      description: 'Lorsque vous matchez avec quelqu\'un, vos messages apparaîtront ici.',
    },
    likes: {
      title: 'Voyez qui vous aime',
      description: 'Passez à Premium pour voir toutes les personnes qui ont swipé à droite sur vous.',
      unlockButton: 'Débloquer les Likes',
    },
    archiveModal: {
      title: 'Accéder aux discussions archivées',
      description: 'Les anciennes discussions sont archivées après 24 heures d\'inactivité. Passez à Premium pour y accéder.',
      upgradeButton: 'Passer à Premium',
      cancelButton: 'Fermer',
    },
    noArchived: {
        title: 'Aucune discussion archivée',
        description: 'Les discussions de plus de 24 heures d\'inactivité apparaîtront ici.'
    }
  },
  chat: {
    title: 'Discussion',
    inputPlaceholder: 'Envoyer un message...',
    toast: {
        icebreakerError: {
            title: 'Erreur lors de la récupération de l\'amorce',
            description: 'Impossible de générer un message d\'amorce. Veuillez réessayer.',
        }
    }
  },
  premium: {
    title: 'Débloquez Ritmaz Premium',
    description: 'Obtenez des fonctionnalités illimitées et maximisez vos chances de trouver le match parfait.',
    card: {
        title: 'Avantages Premium',
        description: 'Choisissez le plan qui vous convient le mieux.',
    },
    features: {
      unlimitedLikes: {
        title: 'Likes illimités',
        description: 'Swipez à droite autant que vous le souhaitez.',
      },
      seeWhoLikesYou: {
        title: 'Voyez qui vous aime',
        description: 'Prenez une longueur d\'avance en voyant qui est déjà intéressé.',
      },
      unlimitedRewinds: {
        title: 'Rewinds illimités',
        description: 'Revenez en arrière et modifiez votre dernier swipe.',
      },
    },
    payment: {
        card: 'Payer par carte',
        google: 'Payer avec Google Pay',
        apple: 'Payer avec Apple Pay',
    },
    alreadyMember: 'Vous êtes déjà membre Premium !',
    terms: 'En vous abonnant, vous acceptez nos conditions d\'utilisation.',
    backButton: 'Retour à la découverte',
    toast: {
      welcome: {
        title: 'Bienvenue sur Premium !',
        description: 'Vous avez débloqué toutes les fonctionnalités premium. Profitez-en !',
      },
    },
    cta: 'Mettre à niveau'
  },
  profile: {
    editButton: 'Modifier le profil',
    settingsButton: 'Paramètres',
    previewButton: 'Aperçu',
    interests: 'Intérêts',
    hobbies: 'Passe-temps',
    playlists: 'Playlists publiques',
    links: {
      verification: 'Vérifier le profil',
      notifications: 'Notifications',
    },
    lifestyle: {
        title: 'Style de vie',
        smoking: {
            label: 'Tabagisme',
            options: {
                'non-smoker': 'Non-fumeur',
                'smoker': 'Fumeur',
                'trying-to-quit': 'Essaie d\'arrêter'
            }
        },
        gym: {
            label: 'Gym',
            options: {
                'regularly': 'Régulièrement',
                'sometimes': 'Parfois',
                'never': 'Jamais'
            }
        },
        social: {
            label: 'Social',
            options: {
                'homebody': 'Casanier',
                'outgoing': 'Sociable',
                'both': 'Un peu des deux'
            }
        }
    },
    edit: {
        title: 'Modifier le profil',
        saveButton: 'Enregistrer',
        saveToast: {
            title: 'Profil enregistré',
            description: 'Vos modifications ont été enregistrées avec succès.'
        },
        photos: {
            title: 'Vos photos',
            description: (max: number) => `Vous pouvez ajouter jusqu'à ${max} photos. Faites glisser pour réorganiser.`,
            addMore: {
                title: 'Ajoutez-en plus !',
                description: (count: number) => `Vous pouvez ajouter ${count} photos de plus. Les profils avec plus de photos attirent plus l'attention.`,
            },
            addPhoto: 'Ajouter une photo',
            tip: 'Conseil : les profils avec au moins 3 photos obtiennent les meilleurs résultats.'
        },
        about: {
            title: 'À propos de moi',
            bio: {
                label: 'Bio',
                placeholder: 'Parlez-nous un peu de vous...'
            },
            job: {
                label: 'Emploi',
                placeholder: 'ex: Ingénieur logiciel'
            },
            location: {
                label: 'Lieu',
                placeholder: 'ex: San Francisco, CA'
            }
        },
        lifestyle: {
            title: 'Style de vie',
            smoking: {
                label: 'Habitudes tabagiques',
                options: {
                    nonSmoker: 'Non-fumeur',
                    smoker: 'Fumeur',
                    tryingToQuit: 'Essaie d\'arrêter'
                }
            },
            gym: {
                label: 'Habitudes de gym',
                 options: {
                    regularly: 'Régulièrement',
                    sometimes: 'Parfois',
                    never: 'Jamais'
                }
            },
            social: {
                label: 'Style social',
                 options: {
                    homebody: 'Casanier',
                    outgoing: 'Sociable',
                    both: 'Un peu des deux'
                }
            }
        },
        passions: {
            title: 'Passions',
            addButton: 'Ajouter',
            interestsPlaceholder: 'Ajouter un intérêt (ex: Indie)',
            hobbiesPlaceholder: 'Ajouter un passe-temps (ex: Randonnée)',
        },
        music: {
            title: 'Musique',
            playlistName: 'Nom de la playlist',
            playlistUrl: 'URL de la playlist',
        },
        location: {
            toast: {
                title: 'Lieu détecté',
                description: 'Nous avons mis à jour votre lieu.'
            }
        }
    },
    verify: {
        title: 'Vérifier le profil',
        cardTitle: 'Faites-vous vérifier',
        cardDescription: 'Obtenez un badge de vérification en prenant une photo rapide pour prouver que c\'est bien vous.',
        anotherPoseButton: 'Autre pose',
        camera: {
            requiredTitle: 'Accès à la caméra requis',
            requiredDescription: 'Veuillez autoriser l\'accès à la caméra dans les paramètres de votre navigateur pour vérifier votre profil.',
            requesting: 'Demande d\'accès à la caméra...',
        },
        verifyButton: 'Me vérifier',
        toast: {
            notSupported: {
                title: 'Caméra non prise en charge',
                description: 'Votre navigateur ne prend pas en charge l\'accès à la caméra, qui est requis pour la vérification.',
            },
            denied: {
                title: 'Accès à la caméra refusé',
                description: 'Veuillez activer les autorisations de la caméra pour utiliser cette fonctionnalité.',
            },
            submitted: {
                title: 'Vérification soumise',
                description: 'Nous examinons votre photo. Vous recevrez un badge sous peu !',
            }
        }
    },
    notifications: {
        title: 'Notifications',
        push: {
            title: 'Notifications push',
            description: 'Restez informé avec des alertes en temps réel sur les nouveaux matchs et messages.',
            enable: 'Activer les notifications push',
        },
        manage: {
            title: 'Gérer les notifications',
            newMatches: 'Nouveaux matchs',
            newMessages: 'Nouveaux messages',
        },
        toast: {
            disabled: 'Notifications push désactivées.',
            enabled: 'Notifications push activées !',
            denied: {
                title: 'Notifications bloquées',
                description: 'Vous devez autoriser les notifications dans les paramètres de votre système.',
            }
        }
    }
  },
  filters: {
    title: 'Filtres',
    description: 'Trouvez la personne parfaite.',
    distanceUnit: {
        label: 'Unité',
        km: 'km',
        mi: 'miles',
    },
    maxDistance: {
      label: 'Distance maximale',
    },
    ageRange: {
      label: 'Tranche d\'âge',
    },
    gender: {
        label: 'Je cherche',
        placeholder: 'Tous',
        options: {
            all: 'Tous',
            woman: 'Femme',
            man: 'Homme',
            nonBinary: 'Non-binaire',
        }
    },
    orientation: {
        label: 'Orientation',
        placeholder: 'Toutes',
        options: {
            all: 'Toutes',
            straight: 'Hétérosexuel(le)',
            gay: 'Gay',
            lesbian: 'Lesbienne',
            bisexual: 'Bisexuel(le)',
            asexual: 'Asexuel(le)',
            pansexual: 'Pansexuel(le)',
        }
    },
    relationship: {
        label: 'Je cherche',
        options: {
            longTerm: 'Relation à long terme',
            shortTerm: 'Relation à court terme',
            friendship: 'Amitié',
            casual: 'Quelque chose de décontracté',
        }
    },
    applyButton: 'Appliquer les filtres',
  },
  settings: {
    title: 'Paramètres',
    language: {
        title: 'Langue',
        description: 'Choisissez la langue d\'affichage de l\'application.',
        selectLabel: 'Sélectionner la langue',
        selectPlaceholder: 'Sélectionner la langue',
    }
  },
  faq: {
    title: 'Questions fréquemment posées',
    description: 'Réponses à vos questions sur Ritmaz.',
    questions: {
        q1: {
            question: 'Comment fonctionne le score musical ?',
            answer: 'Votre score musical est calculé en comparant vos intérêts musicaux et vos playlists publiques avec ceux des autres utilisateurs. Un score plus élevé signifie une plus grande compatibilité musicale !',
        },
        q2: {
            question: 'Que se passe-t-il lorsque j\'atteins ma limite de likes quotidiens ?',
            answer: 'Les utilisateurs standard ont une limite quotidienne de "Likes". Pour obtenir des likes illimités, vous pouvez passer à Ritmaz Premium.',
        },
        q3: {
            question: 'Comment fonctionnent les discussions archivées ?',
            answer: 'Les discussions inactives depuis plus de 24 heures sont automatiquement archivées. Seuls les utilisateurs Premium peuvent accéder à leurs discussions archivées et y répondre.',
        },
        q4: {
            question: 'Comment puis-je vérifier mon profil ?',
            answer: 'Allez sur votre profil et appuyez sur "Vérifier le profil". Il vous sera demandé d\'imiter une pose simple pour confirmer que vous êtes une personne réelle. Les profils vérifiés obtiennent un badge.',
        },
    },
    disclaimer: {
        title: 'Avis de non-responsabilité',
        content: 'Ritmaz est une plateforme qui met en relation des personnes grâce à leur amour de la musique. Cependant, nous ne sommes pas responsables des actions, du comportement ou du contenu partagé par les utilisateurs sur la plateforme. Nous ne procédons pas à des vérifications d\'antécédents criminels de nos utilisateurs. Vous êtes seul responsable de vos interactions avec les autres utilisateurs. Nous vous encourageons à faire preuve de prudence et à exercer votre meilleur jugement lors de vos interactions avec autrui, en ligne et hors ligne. Soyez prudent et prenez des décisions intelligentes.',
    },
  },
};