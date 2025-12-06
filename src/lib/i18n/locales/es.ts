export const es = {
  landing: {
    tagline: 'La aplicación de citas para amantes de la música.',
    createAccountButton: 'Crear cuenta',
    loginButton: 'Iniciar sesión',
    footer: 'Todos los derechos reservados.',
  },
  login: {
    title: 'Bienvenido/a de nuevo',
    description: 'Inicia sesión para continuar tu viaje musical.',
    form: {
      emailOrPhone: {
        label: 'Correo electrónico o Teléfono',
        placeholder: 'Introduce tu correo electrónico o teléfono'
      },
      password: {
        label: 'Contraseña'
      }
    },
    toast: {
        title: '¡Sesión iniciada!',
        description: 'Bienvenido/a de nuevo a Ritmaz.',
    },
    signupPrompt: {
      text: '¿No tienes una cuenta?',
      link: 'Regístrate aquí',
    },
  },
  signup: {
    title: 'Encuentra tu ritmo',
    description: 'Crea una cuenta para empezar a conocer a gente que comparte tu rollo musical.',
    form: {
      name: {
        label: 'Nombre',
        placeholder: 'Introduce tu nombre',
      },
      email: {
        label: 'Correo electrónico',
      },
      password: {
        label: 'Contraseña',
      },
      confirmPassword: {
        label: 'Confirmar contraseña'
      },
      phone: {
        label: 'Número de teléfono',
        placeholder: 'Tu número de teléfono',
        inUse: 'Este número de teléfono ya está en uso.',
      },
      dob: {
        label: 'Fecha de nacimiento',
        placeholder: 'Selecciona una fecha',
      },
      gender: {
        label: 'Género',
        placeholder: 'Selecciona un género',
        options: {
          man: 'Hombre',
          woman: 'Mujer',
          nonBinary: 'No binario',
        }
      },
      orientation: {
        label: 'Orientación sexual',
        placeholder: 'Selecciona una orientación',
        options: {
            straight: 'Heterosexual',
            gay: 'Gay',
            lesbian: 'Lesbiana',
            bisexual: 'Bisexual',
            asexual: 'Asexual',
            pansexual: 'Pansexual',
            preferNotToSay: 'Prefiero no decirlo',
        }
      },
       relationship: {
        label: 'Busco',
        description: 'Selecciona hasta dos.',
        options: {
            longTerm: 'Relación a largo plazo',
            shortTerm: 'Relación a corto plazo',
            friendship: 'Amistad',
            casual: 'Algo casual',
        }
      },
      playlist: {
        label: 'Playlist favorita',
        description: 'Comparte un enlace a tu playlist favorita en Spotify o YouTube Music.',
      },
      favoriteSong: {
        label: 'Canción favorita',
        placeholder: '¿Cuál es tu canción preferida?',
        description: 'Esa canción que puedes escuchar una y otra vez.',
      },
      terms: {
        label: 'Aceptar los Términos y Condiciones',
        description: 'Al continuar, aceptas nuestros',
        link: 'Términos de Servicio'
      }
    },
    submitButton: 'Crear cuenta',
    loginPrompt: {
      text: '¿Ya tienes una cuenta?',
      link: 'Inicia sesión aquí',
    },
    toast: {
      title: '¡Bienvenido/a a bordo!',
      description: 'Tu cuenta ha sido creada con éxito.',
    },
  },
  nav: {
    discover: 'Descubrir',
    explore: 'Explorar',
    messages: 'Bandeja de entrada',
    premium: 'Premium',
    profile: 'Perfil',
    faq: 'FAQ',
  },
  discover: {
    musicScore: 'Puntuación musical',
    distance: {
      away: 'de distancia',
    },
    swipeLabels: {
      like: 'Me gusta',
      nope: 'No',
    },
    noMoreProfiles: {
      title: '¡Eso es todo por hoy!',
      description: 'Has deslizado todos los perfiles de tu zona. Prueba a ampliar tus filtros o vuelve más tarde.',
      searchAgainButton: 'Buscar de nuevo',
    },
    likeLimitModal: {
      title: '¡Desbloquea Likes ilimitados!',
      description: 'Has alcanzado tu límite diario de likes. Pásate a Premium para seguir deslizando.',
      upgradeButton: 'Pasar a Premium',
      cancelButton: 'Quizás más tarde',
    },
    adModal: {
      title: 'Pequeño descanso',
      description: 'Como usuario gratuito, verás un anuncio de vez en cuando. ¡Pásate a Premium para eliminarlos!',
      closeButton: 'Cerrar',
    },
    toast: {
      featureComingSoon: {
        title: 'Función próximamente',
        description: 'Esta función todavía está en desarrollo. ¡Mantente atento!',
      },
      itsAMatch: {
        title: '¡Es un Match!',
        description: 'A ti y a Chloe os gustáis mutuamente. ¡Envíale un mensaje!',
        action: 'Ver Matches',
      },
    },
    profile: {
        chatButton: 'Chatear',
        interestsTitle: 'Intereses',
        playlistsTitle: 'Playlists públicas',
        lookingFor: 'Busco'
    }
  },
  explore: {
    title: 'Explorar',
    tabs: {
        online: 'En línea',
        moments: 'Momentos'
    },
    online: {
        chatButton: 'Chatear',
        requestToChatButton: 'Solicitar chatear',
        requestStatus: {
            pending: 'Pendiente',
            rejected: 'Rechazado',
        }
    },
    noOneOnline: {
        title: 'Nadie cerca',
        description: 'Parece que no hay nadie en línea que coincida con tus filtros en este momento. ¡Amplía tu búsqueda!',
    },
    moments: {
        share: {
            title: 'Comparte un momento',
            description: '¡Comparte lo que estás escuchando o un concierto genial al que fuiste!',
            button: 'Crear momento',
        },
        likes: 'Me gusta'
    },
    toast: {
        requestSent: {
            title: 'Solicitud enviada',
            description: (name: string) => `Tu solicitud de chat ha sido enviada a ${name}.`,
        },
        requestAccepted: {
            title: '¡Solicitud aceptada!',
            description: (name: string) => `${name} ha aceptado tu solicitud de chat.`,
        },
        requestRejected: {
            title: 'Solicitud rechazada',
            description: (name: string) => `${name} ha rechazado tu solicitud de chat.`,
        }
    }
  },
  inbox: {
    title: 'Bandeja de entrada',
    tabs: {
      messages: 'Mensajes',
      matches: 'Matches',
      likes: 'Me gusta',
      archived: 'Archivados'
    },
    noMessages: {
      title: 'Aún no hay mensajes',
      description: 'Cuando hagas match con alguien, tus mensajes aparecerán aquí.',
    },
    likes: {
      title: 'Ver a quién le gustas',
      description: 'Pásate a Premium para ver a todos los que han deslizado a la derecha en tu perfil.',
      unlockButton: 'Desbloquear "Me gusta"',
    },
    archiveModal: {
      title: 'Acceder a los chats archivados',
      description: 'Los chats antiguos se archivan después de 24 horas de inactividad. Pásate a Premium para acceder a ellos.',
      upgradeButton: 'Pasar a Premium',
      cancelButton: 'Cerrar',
    },
    noArchived: {
        title: 'No hay chats archivados',
        description: 'Los chats con más de 24 horas de inactividad aparecerán aquí.'
    }
  },
  chat: {
    title: 'Chat',
    inputPlaceholder: 'Enviar un mensaje...',
    toast: {
        icebreakerError: {
            title: 'Error al obtener el rompehielos',
            description: 'No se pudo generar un mensaje para romper el hielo. Por favor, inténtalo de nuevo.',
        }
    }
  },
  premium: {
    title: 'Desbloquea Ritmaz Premium',
    description: 'Consigue funciones ilimitadas y maximiza tus oportunidades de encontrar el match perfecto.',
    card: {
        title: 'Beneficios Premium',
        description: 'Elige el plan que mejor se adapte a ti.',
    },
    features: {
      unlimitedLikes: {
        title: 'Likes ilimitados',
        description: 'Desliza a la derecha todo lo que quieras.',
      },
      seeWhoLikesYou: {
        title: 'Ver a quién le gustas',
        description: 'Adelántate viendo quién ya está interesado en ti.',
      },
      unlimitedRewinds: {
        title: 'Rewinds ilimitados',
        description: 'Vuelve atrás y cambia tu último deslizamiento.',
      },
      profileBoost: {
        title: 'Boost mensual del perfil',
        description: 'Sé uno de los perfiles principales de tu zona durante 30 minutos.'
      },
      noAds: {
        title: 'Experiencia sin anuncios',
        description: 'Disfruta de Ritmaz sin interrupciones.'
      },
       archivedChats: {
        title: 'Acceder a chats archivados',
        description: 'Lee y responde a tus conversaciones antiguas.'
      }
    },
    payment: {
        card: 'Pagar con tarjeta',
        google: 'Pagar con Google Pay',
        apple: 'Pagar con Apple Pay',
    },
    alreadyMember: '¡Ya eres miembro Premium!',
    terms: 'Al suscribirte, aceptas nuestros términos de servicio.',
    backButton: 'Volver a Descubrir',
    toast: {
      welcome: {
        title: '¡Bienvenido/a a Premium!',
        description: 'Has desbloqueado todas las funciones premium. ¡Disfruta!',
      },
    },
    boost: {
        toast: {
            title: "¡Boost activado!",
            description: "Tu perfil se mostrará a más personas durante los próximos 30 minutos.",
        }
    },
    cta: 'Mejorar',
    comparison: {
      title: 'Comparar planes',
      feature: 'Característica',
      free: 'Gratis',
      premium: 'Premium',
      likes: 'Likes',
      likes_free: 'Limitados diariamente',
      likes_premium: 'Ilimitados',
      rewinds: 'Rewinds',
      rewinds_free: 'Ninguno',
      rewinds_premium: 'Ilimitados',
      see_likes: 'Ver a quién le gustas',
      boost: 'Boost de perfil',
      boost_free: 'No disponible',
      boost_premium: '1 al mes',
      ads: 'Anuncios',
      ads_free: 'Sí',
      ads_premium: 'No',
      archived: 'Chats archivados'
    }
  },
  profile: {
    editButton: 'Editar perfil',
    settingsButton: 'Ajustes',
    previewButton: 'Vista previa',
    interests: 'Intereses',
    hobbies: 'Aficiones',
    playlists: 'Playlists públicas',
    links: {
      verification: 'Verificar perfil',
      notifications: 'Notificaciones',
    },
     lifestyle: {
        title: 'Estilo de vida',
        smoking: {
            label: 'Fumar',
            options: {
                'non-smoker': 'No fumador',
                'smoker': 'Fumador',
                'trying-to-quit': 'Intentando dejarlo'
            }
        },
        gym: {
            label: 'Gimnasio',
            options: {
                'regularly': 'Regularmente',
                'sometimes': 'A veces',
                'never': 'Nunca'
            }
        },
        social: {
            label: 'Social',
            options: {
                'homebody': 'Casero/a',
                'outgoing': 'Extrovertido/a',
                'both': 'Un poco de ambos'
            }
        }
    },
    edit: {
        title: 'Editar perfil',
        saveButton: 'Guardar cambios',
        saveToast: {
            title: 'Perfil guardado',
            description: 'Tus cambios se han guardado correctamente.'
        },
        photos: {
            title: 'Tus fotos',
            description: (max: number) => `Puedes añadir hasta ${max} fotos. Arrastra para reordenar.`,
            addMore: {
                title: '¡Añade más!',
                description: (count: number) => `Puedes añadir ${count} fotos más. Los perfiles con más fotos reciben más atención.`,
            },
            addPhoto: 'Añadir foto',
            tip: 'Consejo: Los perfiles con al menos 3 fotos obtienen los mejores resultados.'
        },
        about: {
            title: 'Sobre mí',
            bio: {
                label: 'Biografía',
                placeholder: 'Cuéntanos un poco sobre ti...'
            },
            job: {
                label: 'Trabajo',
                placeholder: 'p. ej. Ingeniero/a de software'
            },
            location: {
                label: 'Ubicación',
                placeholder: 'p. ej. San Francisco, CA'
            }
        },
        lifestyle: {
            title: 'Estilo de vida',
            smoking: {
                label: 'Hábitos de fumar',
                options: {
                    nonSmoker: 'No fumador/a',
                    smoker: 'Fumador/a',
                    tryingToQuit: 'Intentando dejarlo'
                }
            },
            gym: {
                label: 'Hábitos de gimnasio',
                 options: {
                    regularly: 'Regularmente',
                    sometimes: 'A veces',
                    never: 'Nunca'
                }
            },
            social: {
                label: 'Estilo social',
                 options: {
                    homebody: 'Casero/a',
                    outgoing: 'Extrovertido/a',
                    both: 'Un poco de ambos'
                }
            }
        },
        passions: {
            title: 'Pasiones',
            addButton: 'Añadir',
            interestsPlaceholder: 'Añadir un interés (p. ej. Indie)',
            hobbiesPlaceholder: 'Añadir una afición (p. ej. Senderismo)',
        },
        music: {
            title: 'Música',
            playlistName: 'Nombre de la playlist',
            playlistUrl: 'URL de la playlist',
        },
        location: {
            toast: {
                title: 'Ubicación detectada',
                description: 'Hemos actualizado tu ubicación.'
            }
        }
    },
    verify: {
        title: 'Verificar perfil',
        cardTitle: 'Verifícate',
        cardDescription: 'Consigue una insignia de verificación haciéndote una foto rápida posando para demostrar que eres tú de verdad.',
        anotherPoseButton: 'Otra pose',
        camera: {
            requiredTitle: 'Se requiere acceso a la cámara',
            requiredDescription: 'Por favor, permite el acceso a la cámara en los ajustes de tu navegador para verificar tu perfil.',
            requesting: 'Solicitando acceso a la cámara...',
        },
        verifyButton: 'Verificarme',
        toast: {
            notSupported: {
                title: 'Cámara no compatible',
                description: 'Tu navegador no es compatible con el acceso a la cámara, que es necesario para la verificación.',
            },
            denied: {
                title: 'Acceso a la cámara denegado',
                description: 'Por favor, activa los permisos de la cámara para usar esta función.',
            },
            submitted: {
                title: 'Verificación enviada',
                description: 'Estamos revisando tu foto. ¡Recibirás una insignia en breve!',
            }
        }
    },
    notifications: {
        title: 'Notificaciones',
        push: {
            title: 'Notificaciones push',
            description: 'Mantente al día con alertas en tiempo real sobre nuevos matches y mensajes.',
            enable: 'Activar notificaciones push',
        },
        manage: {
            title: 'Gestionar notificaciones',
            newMatches: 'Nuevos matches',
            newMessages: 'Nuevos mensajes',
        },
        toast: {
            disabled: 'Notificaciones push desactivadas.',
            enabled: '¡Notificaciones push activadas!',
            denied: {
                title: 'Notificaciones bloqueadas',
                description: 'Necesitas permitir las notificaciones en los ajustes de tu sistema.',
            }
        }
    }
  },
  filters: {
    title: 'Filtros',
    description: 'Encuentra a la persona perfecta.',
    distanceUnit: {
        label: 'Unidad',
        km: 'km',
        mi: 'millas',
    },
    maxDistance: {
      label: 'Distancia máxima',
    },
    ageRange: {
      label: 'Rango de edad',
    },
    gender: {
        label: 'Busco',
        placeholder: 'Todos',
        options: {
            all: 'Todos',
            woman: 'Mujer',
            man: 'Hombre',
            nonBinary: 'No binario',
        }
    },
    orientation: {
        label: 'Orientación',
        placeholder: 'Todas',
        options: {
            all: 'Todas',
            straight: 'Heterosexual',
            gay: 'Gay',
            lesbian: 'Lesbiana',
            bisexual: 'Bisexual',
            asexual: 'Asexual',
            pansexual: 'Pansexual',
        }
    },
    relationship: {
        label: 'Busco',
        options: {
            longTerm: 'Relación a largo plazo',
            shortTerm: 'Relación a corto plazo',
            friendship: 'Amistad',
            casual: 'Algo casual',
        }
    },
    applyButton: 'Aplicar filtros',
  },
  settings: {
    title: 'Ajustes',
    language: {
        title: 'Idioma',
        description: 'Elige el idioma de visualización de la aplicación.',
        selectLabel: 'Seleccionar idioma',
        selectPlaceholder: 'Seleccionar idioma',
    }
  },
  faq: {
    title: 'Preguntas frecuentes',
    description: 'Respuestas a tus preguntas sobre Ritmaz.',
    questions: {
        q1: {
            question: '¿Cómo funciona la Puntuación Musical?',
            answer: 'Tu puntuación musical se calcula comparando tus intereses musicales y playlists públicas con las de otros usuarios. ¡Una puntuación más alta significa una mayor compatibilidad musical!',
        },
        q2: {
            question: '¿Qué pasa cuando se me acaban los likes diarios?',
            answer: 'Los usuarios estándar tienen un límite diario de "Me gusta". Para obtener likes ilimitados, puedes pasarte a Ritmaz Premium.',
        },
        q3: {
            question: '¿Cómo funcionan los chats archivados?',
            answer: 'Los chats que han estado inactivos durante más de 24 horas se archivan automáticamente. Solo los usuarios Premium pueden acceder y responder a sus chats archivados.',
        },
        q4: {
            question: '¿Cómo verifico mi perfil?',
            answer: 'Ve a tu perfil y toca "Verificar perfil". Se te pedirá que imites una pose sencilla para confirmar que eres una persona real. Los perfiles verificados obtienen una insignia.',
        },
    },
    disclaimer: {
        title: 'Descargo de responsabilidad',
        content: 'Ritmaz es una plataforma que conecta a personas a través de su amor por la música. Sin embargo, no somos responsables de las acciones, el comportamiento o el contenido compartido por los usuarios en la plataforma. No realizamos verificaciones de antecedentes penales de nuestros usuarios. Eres el único responsable de tus interacciones con otros usuarios. Te animamos a que tengas precaución y uses tu mejor juicio al interactuar con otros, tanto en línea como fuera de línea. Mantente seguro/a y toma decisiones inteligentes.',
    },
  },
  terms: {
    title: 'Términos de Servicio',
    lastUpdated: 'Última actualización: 6 de diciembre de 2025',
    introduction: '¡Bienvenido/a a Ritmaz! Estos Términos de Servicio ("Términos") rigen tu acceso y uso de nuestra aplicación de citas y servicios. Al acceder o utilizar Ritmaz, aceptas estar sujeto/a a estos Términos.',
    sections: {
      eligibility: {
        title: '1. Elegibilidad',
        content: 'Debes tener al menos 18 años para usar Ritmaz. Al usar la aplicación, declaras y garantizas que tienes el derecho, la autoridad y la capacidad para celebrar este acuerdo y cumplir con todos los términos y condiciones.',
      },
      userAccounts: {
        title: '2. Cuentas de usuario',
        content: 'Eres responsable de mantener la confidencialidad de tus credenciales de inicio de sesión, y eres el único responsable de todas las actividades que ocurran en tu cuenta. Aceptas notificarnos inmediatamente cualquier uso no autorizado de tu cuenta.',
      },
      userConduct: {
        title: '3. Conducta del usuario',
        content: 'Aceptas usar Ritmaz de manera responsable y respetuosa. No utilizarás la aplicación para acosar, abusar, amenazar o publicar contenido que sea de odio, difamatorio o de otra manera objetable. No puedes hacerte pasar por ninguna persona o entidad.',
      },
      contentOwnership: {
        title: '4. Propiedad del contenido',
        content: 'Conservas todos los derechos de propiedad sobre las fotos, la información del perfil y otro contenido que publiques en Ritmaz ("Tu Contenido"). Sin embargo, nos otorgas una licencia mundial y libre de regalías para usar, distribuir, reproducir y mostrar Tu Contenido en relación con el funcionamiento del servicio.',
      },
      privacy: {
        title: '5. Privacidad',
        content: 'Tu privacidad es importante para nosotros. Nuestra Política de Privacidad explica cómo recopilamos, usamos y compartimos tu información personal. Te animamos a que la leas detenidamente.',
      },
      termination: {
        title: '6. Terminación',
        content: 'Podemos cancelar o suspender tu cuenta o acceso a la aplicación en cualquier momento, sin previo aviso, por cualquier conducta que creamos que viola estos Términos. Puedes cancelar tu cuenta en cualquier momento siguiendo las instrucciones de la aplicación.',
      },
      disclaimers: {
        title: '7. Descargos de responsabilidad',
        content: 'Ritmaz se proporciona "tal cual", sin garantías de ningún tipo. No garantizamos que la aplicación sea siempre segura, protegida o libre de errores, o que la aplicación funcione siempre sin interrupciones, retrasos o imperfecciones.',
      },
      limitationOfLiability: {
        title: '8. Limitación de responsabilidad',
        content: 'En ningún caso Ritmaz será responsable de ningún daño indirecto, incidental, especial, consecuente o punitivo que surja de o esté relacionado con tu acceso o uso de la aplicación.',
      },
      governingLaw: {
        title: '9. Ley aplicable',
        content: 'Estos Términos se regirán por las leyes de la jurisdicción en la que está registrada nuestra empresa, sin tener en cuenta sus disposiciones sobre conflictos de leyes.',
      },
      changesToTerms: {
        title: '10. Cambios en los Términos',
        content: 'Podemos modificar estos Términos de vez en cuando. Si realizamos cambios sustanciales, te lo notificaremos. Tu uso continuado de la aplicación después de la fecha de entrada en vigor de los Términos revisados constituye tu aceptación de los cambios.',
      },
    },
    contact: 'Si tienes alguna pregunta sobre estos Términos, por favor contáctanos en support@ritmaz.app.',
  }
};

    