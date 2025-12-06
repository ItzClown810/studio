export const ptBR = {
  landing: {
    tagline: 'O aplicativo de namoro para amantes de música.',
    createAccountButton: 'Criar Conta',
    loginButton: 'Entrar',
    footer: 'Todos os direitos reservados.',
  },
  signup: {
    title: 'Encontre Seu Ritmo',
    description: 'Crie uma conta para começar a conhecer pessoas que compartilham sua vibe musical.',
    form: {
      name: {
        label: 'Nome',
        placeholder: 'Digite seu nome',
      },
      email: {
        label: 'E-mail',
      },
      password: {
        label: 'Senha',
      },
      dob: {
        label: 'Data de Nascimento',
        placeholder: 'Selecione uma data',
      },
      gender: {
        label: 'Gênero',
        placeholder: 'Selecione um gênero',
        options: {
          man: 'Homem',
          woman: 'Mulher',
          nonBinary: 'Não-binário',
        }
      },
      orientation: {
        label: 'Orientação Sexual',
        placeholder: 'Selecione uma orientação',
        options: {
            straight: 'Hétero',
            gay: 'Gay',
            lesbian: 'Lésbica',
            bisexual: 'Bissexual',
            asexual: 'Assexual',
            pansexual: 'Pansexual',
            preferNotToSay: 'Prefiro não dizer',
        }
      },
       relationship: {
        label: 'Estou procurando por',
        description: 'Selecione até dois.',
        options: {
            longTerm: 'Relacionamento sério',
            shortTerm: 'Relacionamento curto',
            friendship: 'Amizade',
            casual: 'Algo casual',
        }
      },
      playlist: {
        label: 'Playlist Favorita',
        description: 'Compartilhe um link para sua playlist favorita no Spotify ou YouTube Music.',
      },
      favoriteSong: {
        label: 'Música Favorita',
        placeholder: 'Qual é a sua música preferida?',
        description: 'Aquela que você pode ouvir sem parar.',
      },
      terms: {
        label: 'Aceitar Termos e Condições',
        description: 'Ao continuar, você concorda com nossos',
        link: 'Termos de Serviço'
      }
    },
    submitButton: 'Criar Conta',
    loginPrompt: {
      text: 'Já tem uma conta?',
      link: 'Faça login aqui',
    },
    toast: {
      title: 'Bem-vindo a bordo!',
      description: 'Sua conta foi criada com sucesso.',
    },
  },
  nav: {
    discover: 'Descobrir',
    explore: 'Explorar',
    messages: 'Caixa de Entrada',
    premium: 'Premium',
    profile: 'Perfil',
    faq: 'FAQ',
  },
  discover: {
    musicScore: 'Pontuação Musical',
    distance: {
      away: 'de distância',
    },
    swipeLabels: {
      like: 'Gostei',
      nope: 'Não',
    },
    noMoreProfiles: {
      title: 'Por hoje é só!',
      description: 'Você já viu todos os perfis na sua área. Tente expandir seus filtros ou volte mais tarde.',
      searchAgainButton: 'Buscar Novamente',
    },
    likeLimitModal: {
      title: 'Desbloqueie Likes Ilimitados!',
      description: 'Você atingiu seu limite diário de likes. Assine o Premium para continuar deslizando.',
      upgradeButton: 'Mudar para Premium',
      cancelButton: 'Talvez depois',
    },
    adModal: {
      title: 'Pausa Rápida',
      description: 'Como usuário gratuito, você verá um anúncio de vez em quando. Faça um upgrade para removê-los!',
      closeButton: 'Fechar',
    },
    toast: {
      featureComingSoon: {
        title: 'Recurso em Breve',
        description: 'Este recurso ainda está em desenvolvimento. Fique ligado!',
      },
      itsAMatch: {
        title: 'Deu Match!',
        description: 'Você e Chloe se curtiram. Mande uma mensagem!',
        action: 'Ver Matches',
      },
    },
    profile: {
        chatButton: 'Conversar',
        interestsTitle: 'Interesses',
        playlistsTitle: 'Playlists Públicas',
        lookingFor: 'Procurando por'
    }
  },
  explore: {
    title: 'Explorar',
    tabs: {
        online: 'Online',
        moments: 'Momentos'
    },
    online: {
        chatButton: 'Conversar',
        requestToChatButton: 'Pedir para conversar',
        requestStatus: {
            pending: 'Pendente',
            rejected: 'Rejeitado',
        }
    },
    noOneOnline: {
        title: 'Ninguém por Perto',
        description: 'Parece que não há ninguém online que corresponda aos seus filtros agora. Expanda sua busca!',
    },
    moments: {
        share: {
            title: 'Compartilhe um Momento',
            description: 'Compartilhe o que você está ouvindo ou um show legal que você foi!',
            button: 'Criar Momento',
        },
        likes: 'Curtidas'
    },
    toast: {
        requestSent: {
            title: 'Pedido Enviado',
            description: (name: string) => `Seu pedido de conversa foi enviado para ${name}.`,
        },
        requestAccepted: {
            title: 'Pedido Aceito!',
            description: (name: string) => `${name} aceitou seu pedido de conversa.`,
        },
        requestRejected: {
            title: 'Pedido Rejeitado',
            description: (name: string) => `${name} rejeitou seu pedido de conversa.`,
        }
    }
  },
  inbox: {
    title: 'Caixa de Entrada',
    tabs: {
      messages: 'Mensagens',
      matches: 'Matches',
      likes: 'Curtidas',
      archived: 'Arquivadas'
    },
    noMessages: {
      title: 'Nenhuma Mensagem Ainda',
      description: 'Quando você der match com alguém, suas mensagens aparecerão aqui.',
    },
    likes: {
      title: 'Veja Quem Curtiu Você',
      description: 'Faça upgrade para o Premium para ver todos que deslizaram para a direita em você.',
      unlockButton: 'Desbloquear Curtidas',
    },
    archiveModal: {
      title: 'Acessar Conversas Arquivadas',
      description: 'Conversas antigas são arquivadas após 24 horas de inatividade. Assine o Premium para acessá-las.',
      upgradeButton: 'Mudar para Premium',
      cancelButton: 'Fechar',
    },
    noArchived: {
        title: 'Nenhuma Conversa Arquivada',
        description: 'Conversas com mais de 24 horas de inatividade aparecerão aqui.'
    }
  },
  chat: {
    title: 'Conversa',
    inputPlaceholder: 'Envie uma mensagem...',
    toast: {
        icebreakerError: {
            title: 'Erro ao Buscar Quebra-Gelo',
            description: 'Não foi possível gerar uma mensagem quebra-gelo. Por favor, tente novamente.',
        }
    }
  },
  premium: {
    title: 'Desbloqueie o Ritmaz Premium',
    description: 'Tenha recursos ilimitados e maximize suas chances de encontrar o par perfeito.',
    card: {
        title: 'Benefícios Premium',
        description: 'Escolha o plano que funciona melhor para você.',
    },
    features: {
      unlimitedLikes: {
        title: 'Likes Ilimitados',
        description: 'Deslize para a direita o quanto quiser.',
      },
      seeWhoLikesYou: {
        title: 'Veja Quem Curtiu Você',
        description: 'Saia na frente vendo quem já está interessado.',
      },
      unlimitedRewinds: {
        title: 'Rewinds Ilimitados',
        description: 'Volte e mude seu último deslize.',
      },
    },
    payment: {
        card: 'Pagar com Cartão',
        google: 'Pagar com Google Pay',
        apple: 'Pagar com Apple Pay',
    },
    alreadyMember: 'Você já é um membro Premium!',
    terms: 'Ao assinar, você concorda com nossos termos de serviço.',
    backButton: 'Voltar para Descobrir',
    toast: {
      welcome: {
        title: 'Bem-vindo ao Premium!',
        description: 'Você desbloqueou todos os recursos premium. Aproveite!',
      },
    },
    cta: 'Upgrade'
  },
  profile: {
    editButton: 'Editar Perfil',
    settingsButton: 'Configurações',
    previewButton: 'Pré-visualizar',
    interests: 'Interesses',
    hobbies: 'Passatempos',
    playlists: 'Playlists Públicas',
    links: {
      verification: 'Verificar Perfil',
      notifications: 'Notificações',
    },
    lifestyle: {
        title: 'Estilo de Vida',
        smoking: {
            label: 'Fumante',
            options: {
                'non-smoker': 'Não fumante',
                'smoker': 'Fumante',
                'trying-to-quit': 'Tentando parar'
            }
        },
        gym: {
            label: 'Academia',
            options: {
                'regularly': 'Regularmente',
                'sometimes': 'Às vezes',
                'never': 'Nunca'
            }
        },
        social: {
            label: 'Social',
            options: {
                'homebody': 'Caseiro',
                'outgoing': 'Festeiro',
                'both': 'Um pouco dos dois'
            }
        }
    },
    edit: {
        title: 'Editar Perfil',
        saveButton: 'Salvar Alterações',
        saveToast: {
            title: 'Perfil Salvo',
            description: 'Suas alterações foram salvas com sucesso.'
        },
        photos: {
            title: 'Suas Fotos',
            description: (max: number) => `Você pode adicionar até ${max} fotos. Arraste para reordenar.`,
            addMore: {
                title: 'Adicione Mais!',
                description: (count: number) => `Você pode adicionar mais ${count} fotos. Perfis com mais fotos recebem mais atenção.`,
            },
            addPhoto: 'Adicionar Foto',
            tip: 'Dica: Perfis com pelo menos 3 fotos obtêm os melhores resultados.'
        },
        about: {
            title: 'Sobre Mim',
            bio: {
                label: 'Bio',
                placeholder: 'Conte-nos um pouco sobre você...'
            },
            job: {
                label: 'Trabalho',
                placeholder: 'ex: Engenheiro de Software'
            },
            location: {
                label: 'Localização',
                placeholder: 'ex: São Francisco, CA'
            }
        },
        lifestyle: {
            title: 'Estilo de Vida',
            smoking: {
                label: 'Hábito de fumar',
                options: {
                    nonSmoker: 'Não fumante',
                    smoker: 'Fumante',
                    tryingToQuit: 'Tentando parar'
                }
            },
            gym: {
                label: 'Frequência na academia',
                 options: {
                    regularly: 'Regularmente',
                    sometimes: 'Às vezes',
                    never: 'Nunca'
                }
            },
            social: {
                label: 'Estilo social',
                 options: {
                    homebody: 'Caseiro',
                    outgoing: 'Festeiro',
                    both: 'Um pouco dos dois'
                }
            }
        },
        passions: {
            title: 'Paixões',
            addButton: 'Adicionar',
            interestsPlaceholder: 'Adicionar um interesse (ex: Indie)',
            hobbiesPlaceholder: 'Adicionar um passatempo (ex: Caminhada)',
        },
        music: {
            title: 'Música',
            playlistName: 'Nome da Playlist',
            playlistUrl: 'URL da Playlist',
        },
        location: {
            toast: {
                title: 'Localização Detectada',
                description: 'Nós atualizamos sua localização.'
            }
        }
    },
    verify: {
        title: 'Verificar Perfil',
        cardTitle: 'Seja Verificado',
        cardDescription: 'Ganhe um selo de verificação tirando uma foto rápida fazendo uma pose para provar que é você mesmo.',
        anotherPoseButton: 'Outra Pose',
        camera: {
            requiredTitle: 'Acesso à Câmera Necessário',
            requiredDescription: 'Por favor, permita o acesso à câmera nas configurações do seu navegador para verificar seu perfil.',
            requesting: 'Solicitando acesso à câmera...',
        },
        verifyButton: 'Me Verifique',
        toast: {
            notSupported: {
                title: 'Câmera Não Suportada',
                description: 'Seu navegador não suporta acesso à câmera, que é necessário para a verificação.',
            },
            denied: {
                title: 'Acesso à Câmera Negado',
                description: 'Por favor, ative as permissões da câmera para usar este recurso.',
            },
            submitted: {
                title: 'Verificação Enviada',
                description: 'Estamos analisando sua foto. Você receberá um selo em breve!',
            }
        }
    },
    notifications: {
        title: 'Notificações',
        push: {
            title: 'Notificações Push',
            description: 'Mantenha-se atualizado com alertas em tempo real sobre novos matches e mensagens.',
            enable: 'Ativar Notificações Push',
        },
        manage: {
            title: 'Gerenciar Notificações',
            newMatches: 'Novos Matches',
            newMessages: 'Novas Mensagens',
        },
        toast: {
            disabled: 'Notificações push desativadas.',
            enabled: 'Notificações push ativadas!',
            denied: {
                title: 'Notificações Bloqueadas',
                description: 'Você precisa permitir notificações nas configurações do seu sistema.',
            }
        }
    }
  },
  filters: {
    title: 'Filtros',
    description: 'Encontre a pessoa perfeita.',
    distanceUnit: {
        label: 'Unidade',
        km: 'km',
        mi: 'milhas',
    },
    maxDistance: {
      label: 'Distância Máxima',
    },
    ageRange: {
      label: 'Faixa Etária',
    },
    gender: {
        label: 'Procuro por',
        placeholder: 'Todos',
        options: {
            all: 'Todos',
            woman: 'Mulher',
            man: 'Homem',
            nonBinary: 'Não-binário',
        }
    },
    orientation: {
        label: 'Orientação',
        placeholder: 'Todas',
        options: {
            all: 'Todas',
            straight: 'Hétero',
            gay: 'Gay',
            lesbian: 'Lésbica',
            bisexual: 'Bissexual',
            asexual: 'Assexual',
            pansexual: 'Pansexual',
        }
    },
    relationship: {
        label: 'Procurando Por',
        options: {
            longTerm: 'Relacionamento sério',
            shortTerm: 'Relacionamento curto',
            friendship: 'Amizade',
            casual: 'Algo casual',
        }
    },
    applyButton: 'Aplicar Filtros',
  },
  settings: {
    title: 'Configurações',
    language: {
        title: 'Idioma',
        description: 'Escolha o idioma de exibição do aplicativo.',
        selectLabel: 'Selecionar Idioma',
        selectPlaceholder: 'Selecionar idioma',
    }
  },
  faq: {
    title: 'Perguntas Frequentes',
    description: 'Respostas para suas perguntas sobre o Ritmaz.',
    questions: {
        q1: {
            question: 'Como funciona a Pontuação Musical?',
            answer: 'Sua pontuação musical é calculada comparando seus interesses musicais e playlists públicas com os de outros usuários. Uma pontuação mais alta significa maior compatibilidade musical!',
        },
        q2: {
            question: 'O que acontece quando eu atinjo meu limite diário de likes?',
            answer: 'Usuários padrão têm um limite diário de "Likes". Para obter likes ilimitados, você pode fazer um upgrade para o Ritmaz Premium.',
        },
        q3: {
            question: 'Como funcionam as conversas arquivadas?',
            answer: 'Conversas que estão inativas por mais de 24 horas são automaticamente arquivadas. Apenas usuários Premium podem acessar e responder às suas conversas arquivadas.',
        },
        q4: {
            question: 'Como eu verifico meu perfil?',
            answer: 'Vá para o seu perfil e toque em "Verificar Perfil". Você será solicitado a imitar uma pose simples para confirmar que você é uma pessoa real. Perfis verificados recebem um selo.',
        },
    },
    disclaimer: {
        title: 'Aviso Legal',
        content: 'O Ritmaz é uma plataforma que conecta pessoas através do amor pela música. No entanto, não somos responsáveis pelas ações, comportamento ou conteúdo compartilhado pelos usuários na plataforma. Não realizamos verificações de antecedentes criminais de nossos usuários. Você é o único responsável por suas interações com outros usuários. Encorajamos você a ter cautela e usar seu bom senso ao interagir com outras pessoas, tanto online quanto offline. Fique seguro e tome decisões inteligentes.',
    },
  },
};