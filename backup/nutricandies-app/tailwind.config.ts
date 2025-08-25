import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors:{
        primaria: '#90295a',
        sec: '#f3ca85',
        ter: '#f37931',
        cuar: '#888a8d',
      },
      fontFamily: {
        sans: ['Mulish', ...defaultTheme.fontFamily.sans],
      },
    },
  }
}