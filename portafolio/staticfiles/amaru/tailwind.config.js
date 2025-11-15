tailwind.config = {
      theme: {
        extend: {
          colors: {
            'primary': '#0D0D2B',
            'secondary': '#1E1E3F',
            'accent': '#3A86FF',
            'highlight': '#00F5D4',
            'light-text': '#E0E0E0',
            'dark-text': '#A0A0B0',
          },
          animation: {
            'fade-in-up': 'fadeInUp 1s ease-out forwards',
            'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          },
          keyframes: {
            fadeInUp: {
              '0%': { opacity: '0', transform: 'translateY(20px)' },
              '100%': { opacity: '1', transform: 'translateY(0)' },
            },
          },
        },
      },
    }