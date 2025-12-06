export const ptPT = {
  landing: {
    tagline: 'A aplicação de encontros para amantes de música.',
    createAccountButton: 'Criar Conta',
    loginButton: 'Iniciar Sessão',
    footer: 'Todos os direitos reservados.',
  },
  login: {
    title: 'Bem-vindo de Volta',
    description: 'Inicie sessão para continuar a sua jornada musical.',
    form: {
      emailOrPhone: {
        label: 'Email ou Telemóvel',
        placeholder: 'Introduza o seu email ou telemóvel'
      },
      password: {
        label: 'Palavra-passe'
      }
    },
    toast: {
        title: 'Sessão Iniciada!',
        description: 'Bem-vindo de volta à Ritmaz.',
    },
    signupPrompt: {
      text: 'Não tem uma conta?',
      link: 'Registe-se aqui',
    },
  },
  signup: {
    title: 'Encontre o Seu Ritmo',
    description: 'Crie uma conta para começar a conhecer pessoas que partilham a sua vibe musical.',
    form: {
      name: {
        label: 'Nome',
        placeholder: 'Introduza o seu nome',
      },
      email: {
        label: 'Email',
      },
      password: {
        label: 'Palavra-passe',
      },
      confirmPassword: {
        label: 'Confirmar Palavra-passe'
      },
      phone: {
        label: 'Número de Telemóvel',
        placeholder: 'O seu número de telemóvel',
        inUse: 'Este número de telemóvel já está em uso.',
      },
      dob: {
        label: 'Data de Nascimento',
        placeholder: 'Selecione uma data',
      },
      gender: {
        label: 'Género',
        placeholder: 'Selecione um género',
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
            straight: 'Heterossexual',
            gay: 'Gay',
            lesbian: 'Lésbica',
            bisexual: 'Bissexual',
            asexual: 'Assexual',
            pansexual: 'Pansexual',
            preferNotToSay: 'Prefiro não dizer',
        }
      },
      relationship: {
        label: 'Procuro por',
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
        description: 'Partilhe um link para a sua playlist favorita no Spotify ou YouTube Music.',
      },
      favoriteSong: {
        label: 'Música Favorita',
        placeholder: 'Qual é a sua música de eleição?',
        description: 'Aquela música que consegue ouvir em loop.',
      },
      terms: {
        label: 'Aceitar os Termos e Condições',
        description: 'Ao continuar, concorda com os nossos',
        link: 'Termos de Serviço'
      }
    },
    submitButton: 'Criar Conta',
    loginPrompt: {
      text: 'Já tem uma conta?',
      link: 'Inicie sessão aqui',
    },
    toast: {
      title: 'Bem-vindo a bordo!',
      description: 'A sua conta foi criada com sucesso.',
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
      like: 'Gosto',
      nope: 'Não',
    },
    noMoreProfiles: {
      title: 'É tudo por hoje!',
      description: 'Você já viu todos os perfis na sua área. Tente expandir os seus filtros ou volte mais tarde.',
      searchAgainButton: 'Procurar Novamente',
    },
    likeLimitModal: {
      title: 'Desbloqueie Likes Ilimitados!',
      description: 'Atingiu o seu limite diário de likes. Adira ao Premium para continuar a deslizar.',
      upgradeButton: 'Mudar para Premium',
      cancelButton: 'Talvez mais tarde',
    },
    adModal: {
      title: 'Pausa Rápida',
      description: 'Como utilizador gratuito, verá um anúncio de vez em quando. Faça um upgrade para os remover!',
      closeButton: 'Fechar',
    },
    toast: {
      featureComingSoon: {
        title: 'Funcionalidade em Breve',
        description: 'Esta funcionalidade ainda está em desenvolvimento. Fique atento!',
      },
      itsAMatch: {
        title: 'É um Match!',
        description: 'Você e a Chloe gostaram um do outro. Envie-lhe uma mensagem!',
        action: 'Ver Matches',
      },
    },
    profile: {
        chatButton: 'Conversar',
        interestsTitle: 'Interesses',
        playlistsTitle: 'Playlists Públicas',
        lookingFor: 'À procura de'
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
        description: 'Parece que não há ninguém online que corresponda aos seus filtros neste momento. Expanda a sua pesquisa!',
    },
    moments: {
        share: {
            title: 'Partilhe um Momento',
            description: 'Partilhe o que está a ouvir ou um concerto espetacular a que foi!',
            button: 'Criar Momento',
        },
        likes: 'Gostos'
    },
    toast: {
        requestSent: {
            title: 'Pedido Enviado',
            description: (name: string) => `O seu pedido de conversa foi enviado para ${name}.`,
        },
        requestAccepted: {
            title: 'Pedido Aceite!',
            description: (name: string) => `${name} aceitou o seu pedido de conversa.`,
        },
        requestRejected: {
            title: 'Pedido Rejeitado',
            description: (name: string) => `${name} rejeitou o seu pedido de conversa.`,
        }
    }
  },
  inbox: {
    title: 'Caixa de Entrada',
    tabs: {
      messages: 'Mensagens',
      matches: 'Matches',
      likes: 'Gostos',
      archived: 'Arquivadas'
    },
    noMessages: {
      title: 'Ainda Sem Mensagens',
      description: 'Quando fizer match com alguém, as suas mensagens aparecerão aqui.',
    },
    likes: {
      title: 'Veja Quem Gostou de Si',
      description: 'Faça upgrade para Premium para ver toda a gente que deslizou para a direita em si.',
      unlockButton: 'Desbloquear Gostos',
    },
    archiveModal: {
      title: 'Aceder a Conversas Arquivadas',
      description: 'Conversas antigas são arquivadas após 24 horas de inatividade. Adira ao Premium para aceder a elas.',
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
            title: 'Erro ao Obter Quebra-Gelo',
            description: 'Não foi possível gerar uma mensagem quebra-gelo. Por favor, tente novamente.',
        }
    }
  },
  premium: {
    title: 'Desbloqueie o Ritmaz Premium',
    description: 'Obtenha funcionalidades ilimitadas e maximize as suas chances de encontrar o par perfeito.',
    card: {
        title: 'Benefícios Premium',
        description: 'Escolha o plano que funciona melhor para si.',
    },
    features: {
      unlimitedLikes: {
        title: 'Likes Ilimitados',
        description: 'Deslize para a direita o quanto quiser.',
      },
      seeWhoLikesYou: {
        title: 'Veja Quem Gostou de Si',
        description: 'Ganhe vantagem ao ver quem já está interessado.',
      },
      unlimitedRewinds: {
        title: 'Rewinds Ilimitados',
        description: 'Volte atrás e mude o seu último deslize.',
      },
      profileBoost: {
        title: 'Boost Mensal de Perfil',
        description: 'Seja um dos perfis de topo na sua área por 30 minutos.'
      },
      noAds: {
        title: 'Experiência Sem Anúncios',
        description: 'Desfrute do Ritmaz sem interrupções.'
      },
       archivedChats: {
        title: 'Aceder a Conversas Arquivadas',
        description: 'Leia e responda às suas conversas antigas.'
      }
    },
    payment: {
        card: 'Pagar com Cartão',
        google: 'Pagar com Google Pay',
        apple: 'Pagar com Apple Pay',
    },
    alreadyMember: 'Você já é um membro Premium!',
    terms: 'Ao subscrever, concorda com os nossos termos de serviço.',
    backButton: 'Voltar a Descobrir',
    toast: {
      welcome: {
        title: 'Bem-vindo ao Premium!',
        description: 'Você desbloqueou todas as funcionalidades premium. Aproveite!',
      },
    },
    boost: {
        toast: {
            title: "Boost Ativado!",
            description: "O seu perfil será mostrado a mais pessoas durante os próximos 30 minutos.",
        }
    },
    cta: 'Upgrade',
    comparison: {
      title: 'Comparar Planos',
      feature: 'Funcionalidade',
      free: 'Grátis',
      premium: 'Premium',
      likes: 'Gostos',
      likes_free: 'Limitados Diariamente',
      likes_premium: 'Ilimitados',
      rewinds: 'Rewinds',
      rewinds_free: 'Nenhum',
      rewinds_premium: 'Ilimitados',
      see_likes: 'Ver Quem Gostou de Si',
      boost: 'Boost de Perfil',
      boost_free: 'Não disponível',
      boost_premium: '1 por mês',
      ads: 'Anúncios',
      ads_free: 'Sim',
      ads_premium: 'Não',
      archived: 'Conversas Arquivadas'
    }
  },
  profile: {
    editButton: 'Editar Perfil',
    settingsButton: 'Definições',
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
            label: 'Fumador',
            options: {
                'non-smoker': 'Não fumador',
                'smoker': 'Fumador',
                'trying-to-quit': 'A tentar deixar'
            }
        },
        gym: {
            label: 'Ginásio',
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
                'outgoing': 'Sociável',
                'both': 'Um pouco de ambos'
            }
        }
    },
    edit: {
        title: 'Editar Perfil',
        saveButton: 'Guardar Alterações',
        saveToast: {
            title: 'Perfil Guardado',
            description: 'As suas alterações foram guardadas com sucesso.'
        },
        photos: {
            title: 'As Suas Fotos',
            description: (max: number) => `Pode adicionar até ${max} fotos. Arraste para reordenar.`,
            addMore: {
                title: 'Adicione Mais!',
                description: (count: number) => `Pode adicionar mais ${count} fotos. Perfis com mais fotos recebem mais atenção.`,
            },
            addPhoto: 'Adicionar Foto',
            tip: 'Dica: Perfis com pelo menos 3 fotos obtêm os melhores resultados.'
        },
        about: {
            title: 'Sobre Mim',
            bio: {
                label: 'Bio',
                placeholder: 'Conte-nos um pouco sobre si...'
            },
            job: {
                label: 'Profissão',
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
                    nonSmoker: 'Não fumador',
                    smoker: 'Fumador',
                    tryingToQuit: 'A tentar deixar'
                }
            },
            gym: {
                label: 'Hábito de ginásio',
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
                    outgoing: 'Sociável',
                    both: 'Um pouco de ambos'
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
                title: 'Localização Detetada',
                description: 'Atualizámos a sua localização.'
            }
        }
    },
    verify: {
        title: 'Verificar Perfil',
        cardTitle: 'Seja Verificado',
        cardDescription: 'Ganhe um selo de verificação ao tirar uma foto rápida a fazer uma pose para provar que é mesmo você.',
        anotherPoseButton: 'Outra Pose',
        camera: {
            requiredTitle: 'Acesso à Câmara Necessário',
            requiredDescription: 'Por favor, permita o acesso à câmara nas definições do seu navegador para verificar o seu perfil.',
            requesting: 'A solicitar acesso à câmara...',
        },
        verifyButton: 'Verificar-me',
        toast: {
            notSupported: {
                title: 'Câmara Não Suportada',
                description: 'O seu navegador não suporta acesso à câmara, que é necessário para a verificação.',
            },
            denied: {
                title: 'Acesso à Câmara Negado',
                description: 'Por favor, ative as permissões da câmara para usar esta funcionalidade.',
            },
            submitted: {
                title: 'Verificação Submetida',
                description: 'Estamos a rever a sua foto. Receberá um selo em breve!',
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
            title: 'Gerir Notificações',
            newMatches: 'Novos Matches',
            newMessages: 'Novas Mensagens',
        },
        toast: {
            disabled: 'Notificações push desativadas.',
            enabled: 'Notificações push ativadas!',
            denied: {
                title: 'Notificações Bloqueadas',
                description: 'Precisa de permitir notificações nas definições do seu sistema.',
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
            straight: 'Heterossexual',
            gay: 'Gay',
            lesbian: 'Lésbica',
            bisexual: 'Bissexual',
            asexual: 'Assexual',
            pansexual: 'Pansexual',
        }
    },
    relationship: {
        label: 'Procuro por',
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
    title: 'Definições',
    language: {
        title: 'Idioma',
        description: 'Escolha o idioma de exibição da aplicação.',
        selectLabel: 'Selecionar Idioma',
        selectPlaceholder: 'Selecionar idioma',
    }
  },
  faq: {
    title: 'Perguntas Frequentes',
    description: 'Respostas às suas perguntas sobre o Ritmaz.',
    questions: {
        q1: {
            question: 'Como funciona a Pontuação Musical?',
            answer: 'A sua pontuação musical é calculada comparando os seus interesses musicais e playlists públicas com os de outros utilizadores. Uma pontuação mais alta significa maior compatibilidade musical!',
        },
        q2: {
            question: 'O que acontece quando atinjo o meu limite diário de likes?',
            answer: 'Os utilizadores padrão têm um limite diário de "Gostos". Para obter gostos ilimitados, pode fazer um upgrade para o Ritmaz Premium.',
        },
        q3: {
            question: 'Como funcionam as conversas arquivadas?',
            answer: 'Conversas que estiveram inativas por mais de 24 horas são automaticamente arquivadas. Apenas os utilizadores Premium podem aceder e responder às suas conversas arquivadas.',
        },
        q4: {
            question: 'Como verifico o meu perfil?',
            answer: 'Vá ao seu perfil e toque em "Verificar Perfil". Ser-lhe-á pedido que imite uma pose simples para confirmar que é uma pessoa real. Os perfis verificados recebem um selo.',
        },
    },
    disclaimer: {
        title: 'Aviso Legal',
        content: 'O Ritmaz é uma plataforma que conecta pessoas através do amor pela música. No entanto, não somos responsáveis pelas ações, comportamento ou conteúdo partilhado pelos utilizadores na plataforma. Não realizamos verificações de antecedentes criminais dos nossos utilizadores. Você é o único responsável pelas suas interações com outros utilizadores. Encorajamo-lo a ter cautela e a usar o seu bom senso ao interagir com outros, tanto online como offline. Esteja seguro e tome decisões inteligentes.',
    },
  },
  terms: {
    title: 'Termos de Serviço',
    lastUpdated: 'Última atualização: 6 de dezembro de 2025',
    introduction: 'Bem-vindo ao Ritmaz! Estes Termos de Serviço ("Termos") regem o seu acesso e utilização da nossa aplicação de encontros e serviços. Ao aceder ou utilizar o Ritmaz, concorda em ficar vinculado por estes Termos.',
    sections: {
      eligibility: {
        title: '1. Elegibilidade',
        content: 'Deve ter pelo menos 18 anos de idade para utilizar o Ritmaz. Ao utilizar a aplicação, declara e garante que tem o direito, autoridade e capacidade para celebrar este contrato e para cumprir todos os termos e condições.',
      },
      userAccounts: {
        title: '2. Contas de Utilizador',
        content: 'É responsável por manter a confidencialidade das suas credenciais de login, e é o único responsável por todas as atividades que ocorram na sua conta. Concorda em notificar-nos imediatamente sobre qualquer utilização não autorizada da sua conta.',
      },
      userConduct: {
        title: '3. Conduta do Utilizador',
        content: 'Concorda em utilizar o Ritmaz de forma responsável e respeitosa. Não utilizará a aplicação para assediar, abusar, ameaçar ou publicar conteúdo que seja odioso, difamatório ou de outra forma censurável. Não pode fazer-se passar por qualquer pessoa ou entidade.',
      },
      contentOwnership: {
        title: '4. Propriedade do Conteúdo',
        content: 'Mantém todos os direitos de propriedade sobre as fotos, informações de perfil e outro conteúdo que publicar no Ritmaz ("O Seu Conteúdo"). No entanto, concede-nos uma licença mundial e isenta de royalties para utilizar, distribuir, reproduzir e exibir O Seu Conteúdo em conexão com a operação do serviço.',
      },
      privacy: {
        title: '5. Privacidade',
        content: 'A sua privacidade é importante para nós. A nossa Política de Privacidade explica como recolhemos, utilizamos e partilhamos as suas informações pessoais. Encorajamo-lo a lê-la cuidadosamente.',
      },
      termination: {
        title: '6. Rescisão',
        content: 'Podemos rescindir ou suspender a sua conta ou acesso à aplicação a qualquer momento, sem aviso prévio, por qualquer conduta que acreditemos que viola estes Termos. Pode rescindir a sua conta a qualquer momento, seguindo as instruções na aplicação.',
      },
      disclaimers: {
        title: '7. Isenções de Responsabilidade',
        content: 'O Ritmaz é fornecido "tal como está", sem quaisquer garantias de qualquer tipo. Não garantimos que a aplicação será sempre segura, protegida ou isenta de erros, ou que a aplicação funcionará sempre sem interrupções, atrasos ou imperfeições.',
      },
      limitationOfLiability: {
        title: '8. Limitação de Responsabilidade',
        content: 'Em nenhuma circunstância o Ritmaz será responsável por quaisquer danos indiretos, incidentais, especiais, consequenciais ou punitivos decorrentes de ou relacionados com o seu acesso ou utilização da aplicação.',
      },
      governingLaw: {
        title: '9. Lei Aplicável',
        content: 'Estes Termos serão regidos pelas leis da jurisdição em que a nossa empresa está registada, sem consideração pelas suas disposições sobre conflitos de leis.',
      },
      changesToTerms: {
        title: '10. Alterações aos Termos',
        content: 'Podemos modificar estes Termos de tempos a tempos. Se fizermos alterações materiais, iremos notificá-lo. A sua utilização continuada da aplicação após a data de entrada em vigor dos Termos revistos constitui a sua aceitação das alterações.',
      },
    },
    contact: 'Se tiver alguma questão sobre estes Termos, por favor contacte-nos em support@ritmaz.app.',
  }
};

    