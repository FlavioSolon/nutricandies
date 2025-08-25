export default defineEventHandler((event) => {
    return {
      Banners: [
        {
          Title: 'Banner 1',
          Image: 'http://localhost:3000/_nuxt/assets/Banners/C%C3%B3pia%20de%201.png',
        },
        {
          Title: 'Banner 2',
          Image: 'http://localhost:3000/_nuxt/assets/Banners/C%C3%B3pia%20de%202.png',
        },
        {
          Title: 'Banner 3',
          Image: 'http://localhost:3000/_nuxt/assets/Banners/criancas_desktop.png',
        },
      ],
      banners_mobile: [
        {
          Title: 'Banner 1',
          Image: 'http://localhost:3000/_nuxt/assets/banners_mobile/1.png',
        },
        {
          Title: 'Banner 2',
          Image: 'http://localhost:3000/_nuxt/assets/banners_mobile/2.png',
        },
        {
          Title: 'Banner 3',
          Image: 'http://localhost:3000/_nuxt/assets/banners_mobile/criancas_mobile.png',
        },
      ],
    };
  }
);