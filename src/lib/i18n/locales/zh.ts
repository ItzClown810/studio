export const zh = {
  landing: {
    tagline: '音乐爱好者的交友应用。',
    createAccountButton: '创建账户',
    loginButton: '登录',
    footer: '版权所有。',
  },
  login: {
    title: '欢迎回来',
    description: '登录以继续您的音乐之旅。',
    form: {
      emailOrPhone: {
        label: '电子邮件或电话',
        placeholder: '输入您的电子邮件或电话号码'
      },
      password: {
        label: '密码'
      }
    },
    toast: {
        title: '已登录！',
        description: '欢迎回到Ritmaz。',
    },
    signupPrompt: {
      text: '没有账户？',
      link: '在此注册',
    },
  },
  signup: {
    title: '找到你的节奏',
    description: '创建一个帐户，开始与分享你音乐氛围的人见面。',
    form: {
      name: {
        label: '姓名',
        placeholder: '输入你的名字',
      },
      email: {
        label: '电子邮件',
      },
      password: {
        label: '密码',
      },
      confirmPassword: {
        label: '确认密码'
      },
      phone: {
        label: '电话号码',
        placeholder: '您的电话号码',
        inUse: '该电话号码已被使用。',
      },
      dob: {
        label: '出生日期',
        placeholder: '选择一个日期',
      },
      gender: {
        label: '性别',
        placeholder: '选择一个性别',
        options: {
          man: '男',
          woman: '女',
          nonBinary: '非二元',
        }
      },
      orientation: {
        label: '性取向',
        placeholder: '选择一个取向',
        options: {
            straight: '异性恋',
            gay: '男同性恋',
            lesbian: '女同性恋',
            bisexual: '双性恋',
            asexual: '无性恋',
            pansexual: '泛性恋',
            preferNotToSay: '不想说',
        }
      },
       relationship: {
        label: '我正在寻找',
        description: '最多选择两个。',
        options: {
            longTerm: '长期关系',
            shortTerm: '短期关系',
            friendship: '友谊',
            casual: '随便看看',
        }
      },
      playlist: {
        label: '最喜欢的播放列表',
        description: '在Spotify或YouTube Music上分享你最喜欢的播放列表的链接。',
      },
      favoriteSong: {
        label: '最喜欢的歌曲',
        placeholder: '你最喜欢的歌曲是什么？',
        description: '那首你可以单曲循环的歌。',
      },
      terms: {
        label: '接受条款和条件',
        description: '继续即表示您同意我们的',
        link: '服务条款'
      }
    },
    submitButton: '创建账户',
    loginPrompt: {
      text: '已经有账户了？',
      link: '在这里登录',
    },
    toast: {
      title: '欢迎登机！',
      description: '您的帐户已成功创建。',
    },
  },
  nav: {
    discover: '发现',
    explore: '探索',
    messages: '收件箱',
    premium: '高级版',
    profile: '个人资料',
    faq: '常见问题',
  },
  discover: {
    musicScore: '音乐得分',
    distance: {
      away: '以外',
    },
    swipeLabels: {
      like: '喜欢',
      nope: '不喜欢',
    },
    noMoreProfiles: {
      title: '今天就到这里！',
      description: '您已经浏览了您所在地区的所有个人资料。尝试扩大您的筛选范围或稍后再回来查看。',
      searchAgainButton: '再次搜索',
    },
    likeLimitModal: {
      title: '解锁无限喜欢！',
      description: '您已达到每日喜欢上限。升级到高级版以继续滑动。',
      upgradeButton: '升级到高级版',
      cancelButton: '也许以后',
    },
    adModal: {
      title: '稍事休息',
      description: '作为免费用户，您会不时看到广告。升级以移除它们！',
      closeButton: '关闭',
    },
    toast: {
      featureComingSoon: {
        title: '功能即将推出',
        description: '此功能仍在开发中。敬请期待！',
      },
      itsAMatch: {
        title: '配对成功！',
        description: '您和Chloe互相喜欢。给她发个消息吧！',
        action: '查看配对',
      },
    },
    profile: {
        chatButton: '聊天',
        interestsTitle: '兴趣',
        playlistsTitle: '公开播放列表',
        lookingFor: '寻找'
    }
  },
  explore: {
    title: '探索',
    tabs: {
        online: '在线',
        moments: '瞬间'
    },
    online: {
        chatButton: '聊天',
        requestToChatButton: '请求聊天',
        requestStatus: {
            pending: '待定',
            rejected: '已拒绝',
        }
    },
    noOneOnline: {
        title: '附近无人',
        description: '似乎现在没有符合您筛选条件的人在线。扩大您的搜索范围！',
    },
    moments: {
        share: {
            title: '分享一个瞬间',
            description: '分享您正在听的音乐或您去过的酷炫音乐会！',
            button: '创建瞬间',
        },
        likes: '喜欢'
    },
    toast: {
        requestSent: {
            title: '请求已发送',
            description: (name: string) => `您的聊天请求已发送给${name}。`,
        },
        requestAccepted: {
            title: '请求已接受！',
            description: (name: string) => `${name}接受了您的聊天请求。`,
        },
        requestRejected: {
            title: '请求已拒绝',
            description: (name: string) => `${name}拒绝了您的聊天请求。`,
        }
    }
  },
  inbox: {
    title: '收件箱',
    tabs: {
      messages: '消息',
      matches: '配对',
      likes: '喜欢',
      archived: '已存档'
    },
    noMessages: {
      title: '暂无消息',
      description: '当您与某人配对时，您的消息将显示在这里。',
    },
    likes: {
      title: '查看谁喜欢您',
      description: '升级到高级版，查看所有对您右滑的人。',
      unlockButton: '解锁喜欢',
    },
    archiveModal: {
      title: '访问已存档的聊天',
      description: '闲置超过24小时的旧聊天将被存档。获取高级版以访问它们。',
      upgradeButton: '升级到高级版',
      cancelButton: '关闭',
    },
    noArchived: {
        title: '没有已存档的聊天',
        description: '闲置超过24小时的聊天将显示在这里。'
    }
  },
  chat: {
    title: '聊天',
    inputPlaceholder: '发送消息...',
    toast: {
        icebreakerError: {
            title: '获取搭讪语时出错',
            description: '无法生成搭讪消息。请再试一次。',
        }
    }
  },
  premium: {
    title: '解锁Ritmaz高级版',
    description: '获得无限功能，最大化您找到完美匹配的机会。',
    card: {
        title: '高级版权益',
        description: '选择最适合您的计划。',
    },
    features: {
      unlimitedLikes: {
        title: '无限喜欢',
        description: '随心所欲地右滑。',
      },
      seeWhoLikesYou: {
        title: '查看谁喜欢您',
        description: '通过查看谁已经对您感兴趣来抢占先机。',
      },
      unlimitedRewinds: {
        title: '无限倒带',
        description: '返回并更改您的上一次滑动。',
      },
      profileBoost: {
        title: '每月个人资料加速',
        description: '在30分钟内成为您所在地区的顶尖个人资料之一。'
      },
      noAds: {
        title: '无广告体验',
        description: '不受任何干扰地享受Ritmaz。'
      },
       archivedChats: {
        title: '访问已存档的聊天',
        description: '阅读并回复您的旧对话。'
      }
    },
    payment: {
        card: '用卡支付',
        google: '用Google Pay支付',
        apple: '用Apple Pay支付',
    },
    alreadyMember: '您已经是高级版会员了！',
    terms: '订阅即表示您同意我们的服务条款。',
    backButton: '返回发现',
    toast: {
      welcome: {
        title: '欢迎加入高级版！',
        description: '您已解锁所有高级功能。尽情享受吧！',
      },
    },
    boost: {
        toast: {
            title: "加速已激活！",
            description: "在接下来的30分钟内，您的个人资料将向更多人展示。",
        }
    },
    cta: '升级',
    comparison: {
      title: '比较计划',
      feature: '功能',
      free: '免费',
      premium: '高级版',
      likes: '喜欢',
      likes_free: '每日有限',
      likes_premium: '无限',
      rewinds: '倒带',
      rewinds_free: '无',
      rewinds_premium: '无限',
      see_likes: '查看谁喜欢你',
      boost: '个人资料加速',
      boost_free: '不可用',
      boost_premium: '每月1次',
      ads: '广告',
      ads_free: '有',
      ads_premium: '无',
      archived: '已存档的聊天'
    }
  },
  profile: {
    editButton: '编辑个人资料',
    settingsButton: '设置',
    previewButton: '预览',
    interests: '兴趣',
    hobbies: '爱好',
    playlists: '公开播放列表',
    links: {
      verification: '验证个人资料',
      notifications: '通知',
    },
     lifestyle: {
        title: '生活方式',
        smoking: {
            label: '吸烟',
            options: {
                'non-smoker': '不吸烟',
                'smoker': '吸烟',
                'trying-to-quit': '正在戒烟'
            }
        },
        gym: {
            label: '健身房',
            options: {
                'regularly': '经常',
                'sometimes': '有时',
                'never': '从不'
            }
        },
        social: {
            label: '社交',
            options: {
                'homebody': '宅男/宅女',
                'outgoing': '外向',
                'both': '两者兼备'
            }
        }
    },
    edit: {
        title: '编辑个人资料',
        saveButton: '保存更改',
        saveToast: {
            title: '个人资料已保存',
            description: '您的更改已成功保存。'
        },
        photos: {
            title: '你的照片',
            description: (max: number) => `您最多可以添加${max}张照片。拖动以重新排序。`,
            addMore: {
                title: '添加更多！',
                description: (count: number) => `您还可以添加${count}张照片。拥有更多照片的个人资料会获得更多关注。`,
            },
            addPhoto: '添加照片',
            tip: '提示：拥有至少3张照片的个人资料效果最佳。'
        },
        about: {
            title: '关于我',
            bio: {
                label: '个人简介',
                placeholder: '告诉我们一些关于你自己的事...'
            },
            job: {
                label: '工作',
                placeholder: '例如 软件工程师'
            },
            location: {
                label: '地点',
                placeholder: '例如 旧金山, 加州'
            }
        },
        lifestyle: {
            title: '生活方式',
            smoking: {
                label: '吸烟习惯',
                options: {
                    nonSmoker: '不吸烟',
                    smoker: '吸烟',
                    tryingToQuit: '正在戒烟'
                }
            },
            gym: {
                label: '健身习惯',
                 options: {
                    regularly: '经常',
                    sometimes: '有时',
                    never: '从不'
                }
            },
            social: {
                label: '社交风格',
                 options: {
                    homebody: '宅男/宅女',
                    outgoing: '外向',
                    both: '两者兼备'
                }
            }
        },
        passions: {
            title: '热情',
            addButton: '添加',
            interestsPlaceholder: '添加兴趣（例如 独立音乐）',
            hobbiesPlaceholder: '添加爱好（例如 远足）',
        },
        music: {
            title: '音乐',
            playlistName: '播放列表名称',
            playlistUrl: '播放列表网址',
        },
        location: {
            toast: {
                title: '位置已检测',
                description: '我们已更新您的位置。'
            }
        }
    },
    verify: {
        title: '验证个人资料',
        cardTitle: '获取验证',
        cardDescription: '通过快速拍照摆姿势证明您是真人，即可获得验证徽章。',
        anotherPoseButton: '换个姿势',
        camera: {
            requiredTitle: '需要摄像头访问权限',
            requiredDescription: '请在您的浏览器设置中允许摄像头访问以验证您的个人资料。',
            requesting: '正在请求摄像头访问权限...',
        },
        verifyButton: '验证我',
        toast: {
            notSupported: {
                title: '不支持摄像头',
                description: '您的浏览器不支持摄像头访问，这是验证所必需的。',
            },
            denied: {
                title: '摄像头访问被拒绝',
                description: '请启用摄像头权限以使用此功能。',
            },
            submitted: {
                title: '验证已提交',
                description: '我们正在审核您的照片。您很快就会收到一个徽章！',
            }
        }
    },
    notifications: {
        title: '通知',
        push: {
            title: '推送通知',
            description: '通过关于新配对和消息的实时警报保持更新。',
            enable: '启用推送通知',
        },
        manage: {
            title: '管理通知',
            newMatches: '新配对',
            newMessages: '新消息',
        },
        toast: {
            disabled: '推送通知已禁用。',
            enabled: '推送通知已启用！',
            denied: {
                title: '通知被阻止',
                description: '您需要在系统设置中允许通知。',
            }
        }
    }
  },
  filters: {
    title: '筛选',
    description: '找到完美的人。',
    distanceUnit: {
        label: '单位',
        km: '公里',
        mi: '英里',
    },
    maxDistance: {
      label: '最大距离',
    },
    ageRange: {
      label: '年龄范围',
    },
    gender: {
        label: '我正在寻找',
        placeholder: '全部',
        options: {
            all: '全部',
            woman: '女',
            man: '男',
            nonBinary: '非二元',
        }
    },
    orientation: {
        label: '取向',
        placeholder: '全部',
        options: {
            all: '全部',
            straight: '异性恋',
            gay: '男同性恋',
            lesbian: '女同性恋',
            bisexual: '双性恋',
            asexual: '无性恋',
            pansexual: '泛性恋',
        }
    },
    relationship: {
        label: '寻找',
        options: {
            longTerm: '长期关系',
            shortTerm: '短期关系',
            friendship: '友谊',
            casual: '随便看看',
        }
    },
    applyButton: '应用筛选',
  },
  settings: {
    title: '设置',
    language: {
        title: '语言',
        description: '选择应用程序的显示语言。',
        selectLabel: '选择语言',
        selectPlaceholder: '选择语言',
    }
  },
  faq: {
    title: '常见问题',
    description: '关于Ritmaz的问题的答案。',
    questions: {
        q1: {
            question: '音乐得分如何运作？',
            answer: '您的音乐得分是通过将您的音乐兴趣和公开播放列表与其他用户进行比较来计算的。得分越高意味着音乐兼容性越高！',
        },
        q2: {
            question: '当我的每日喜欢用完时会发生什么？',
            answer: '标准用户每天有“喜欢”的限制。要获得无限的喜欢，您可以升级到Ritmaz高级版。',
        },
        q3: {
            question: '已存档的聊天如何运作？',
            answer: '闲置超过24小时的聊天会自动存档。只有高级版用户才能访问和回复他们已存档的聊天。',
        },
        q4: {
            question: '如何验证我的个人资料？',
            answer: '转到您的个人资料并点击“验证个人资料”。系统会要求您模仿一个简单的姿势来确认您是真人。已验证的个人资料会获得一个徽章。',
        },
    },
    disclaimer: {
        title: '免责声明',
        content: 'Ritmaz是一个通过对音乐的热爱将人们联系起来的平台。但是，我们不对用户在平台上的行为、举止或分享的内容负责。我们不对我们的用户进行犯罪背景调查。您对与其他用户的互动负全部责任。我们鼓励您在线上和线下与他人互动时保持谨慎并运用最佳判断。注意安全并做出明智的选择。',
    },
  },
  terms: {
    title: '服务条款',
    lastUpdated: '最后更新日期：2025年12月6日',
    introduction: '欢迎来到Ritmaz！本服务条款（“条款”）管辖您对我们交友应用和服务的访问和使用。访问或使用Ritmaz，即表示您同意受本条款的约束。',
    sections: {
      eligibility: {
        title: '1. 资格',
        content: '您必须年满18岁才能使用Ritmaz。使用本应用即表示您声明并保证您有权、有权力和有能力签订本协议并遵守所有条款和条件。',
      },
      userAccounts: {
        title: '2. 用户帐户',
        content: '您有责任维护您的登录凭据的机密性，并且您对在您的帐户下发生的所有活动负全部责任。您同意立即通知我们任何未经授权使用您的帐户的行为。',
      },
      userConduct: {
        title: '3. 用户行为',
        content: '您同意以负责任和尊重的方式使用Ritmaz。您不会使用本应用骚扰、辱骂、威胁或发布可恶、诽谤或其他令人反感的内容。您不得冒充任何个人或实体。',
      },
      contentOwnership: {
        title: '4. 内容所有权',
        content: '您保留您在Ritmaz上发布的照片、个人资料信息和其他内容（“您的内容”）的所有所有权。但是，您授予我们一项全球性、免版税的许可，以使用、分发、复制和显示与运营服务相关的您的内容。',
      },
      privacy: {
        title: '5. 隐私',
        content: '您的隐私对我们很重要。我们的隐私政策解释了我们如何收集、使用和分享您的个人信息。我们鼓励您仔细阅读。',
      },
      termination: {
        title: '6. 终止',
        content: '我们可能随时终止或暂停您的帐户或对应用的访问，恕不另行通知，因为我们认为任何行为违反了这些条款。您可以随时按照应用中的说明终止您的帐户。',
      },
      disclaimers: {
        title: '7. 免责声明',
        content: 'Ritmaz按“原样”提供，不作任何形式的保证。我们不保证应用将始终安全、可靠或无错误，或者应用将始终在没有中断、延迟或不完善的情况下运行。',
      },
      limitationOfLiability: {
        title: '8. 责任限制',
        content: '在任何情况下，Ritmaz均不对因您访问或使用本应用而引起或与之相关的任何间接、附带、特殊、后果性或惩罚性损害承担责任。',
      },
      governingLaw: {
        title: '9. 管辖法律',
        content: '本条款应受我们公司注册所在司法管辖区的法律管辖，不考虑其法律冲突规定。',
      },
      changesToTerms: {
        title: '10. 条款变更',
        content: '我们可能会不时修改这些条款。如果我们做出重大更改，我们将向您提供通知。在修订条款生效日期后继续使用本应用即表示您接受这些更改。',
      },
    },
    contact: '如果您对这些条款有任何疑问，请通过support@ritmaz.app与我们联系。',
  }
};

    