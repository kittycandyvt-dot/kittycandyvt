/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, `${i / 100}`])),
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			},
  			// Holiday palette: "pink" is now holly red, "fuchsia" is cranberry,
  			// "plum" is evergreen. Kept under the same names so every page follows.
  			pink: {
  				50: '#fff2f2',
  				100: '#ffe1e1',
  				200: '#ffc7c7',
  				300: '#fca5a5',
  				400: '#f47373',
  				500: '#d92632',
  				600: '#b91c26',
  				700: '#98141d',
  				800: '#7c1319',
  				900: '#5f1216',
  				950: '#3a0a0d'
  			},
  			fuchsia: {
  				50: '#fdf3f5',
  				100: '#fbe4e9',
  				200: '#f7c9d3',
  				300: '#ef9db0',
  				400: '#e06a86',
  				500: '#b81d3f',
  				600: '#9a1734',
  				700: '#7d142c',
  				800: '#661327',
  				900: '#4f0f1f',
  				950: '#2e0812'
  			},
  			plum: {
  				50: '#f3f9f5',
  				100: '#e5f2ea',
  				200: '#cbe4d5',
  				300: '#a3cdb5',
  				400: '#74b092',
  				500: '#4d9073',
  				600: '#3a735b',
  				700: '#2f5c4a',
  				800: '#274a3d',
  				900: '#14301f',
  				950: '#0b1f14'
  			},
  			gold: {
  				50: '#fdf9ed',
  				100: '#fbf0cd',
  				200: '#f6e29b',
  				300: '#eecd63',
  				400: '#e3b63c',
  				500: '#c99a2e',
  				600: '#a87d1f',
  				700: '#855f1b',
  				800: '#6b4c1c',
  				900: '#573e1b',
  				950: '#33220a'
  			},
  			'rose-quartz': '#fbfdfb'
  		},
  		fontFamily: {
  			heading: ['var(--font-heading)'],
  			body: ['var(--font-body)'],
  			display: ['var(--font-display)'],
  			mono: ['var(--font-mono)']
  		},
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
