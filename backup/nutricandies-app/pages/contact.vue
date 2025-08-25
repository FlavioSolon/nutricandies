<template>
  <div class="container mx-auto p-8 max-w-5xl">
    <div class="text-center mb-12">
      <p class="text-2xl font-bold text-primaria dark:text-white">
        Bem-vindo(a) a nossa central de atendimento!
      </p>
    </div>

    <div class="flex justify-center mb-12">
      <div class="hidden md:flex space-x-4">
        <button
          v-for="formOption in formOptions"
          :key="formOption.value"
          @click="selectedForm = formOption.value"
          :class="['py-2 px-6 font-semibold rounded-lg transition-all', selectedForm === formOption.value ? 'bg-primaria text-white' : 'bg-gray-200 dark:bg-[#48489c] hover:bg-gray-300']">
          {{ formOption.label }}
        </button>
      </div>

      <div class="md:hidden w-full">
        <select v-model="selectedForm" class="w-full p-2 border rounded">
          <option v-for="formOption in formOptions" :key="formOption.value" :value="formOption.value">
            {{ formOption.label }}
          </option>
        </select>
      </div>
    </div>

    <transition name="fade" mode="out-in">
      <component :is="getFormComponent" key="selectedForm" />
    </transition>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12" data-aos="fade-up">
      <div class="flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 256 258"><defs><linearGradient id="logosWhatsappIcon0" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stop-color="#1faf38"/><stop offset="100%" stop-color="#60d669"/></linearGradient><linearGradient id="logosWhatsappIcon1" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stop-color="#f9f9f9"/><stop offset="100%" stop-color="#fff"/></linearGradient></defs><path fill="url(#logosWhatsappIcon0)" d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004"/><path fill="url(#logosWhatsappIcon1)" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"/><path fill="#fff" d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"/></svg>
        </div>
        <p class="text-gray-700 font-medium dark:text-white">Entre em contato via WhatsApp</p>
        <a href="https://wa.me/YOUR_NUMBER" class="text-primaria dark:text-white mt-4 font-semibold hover:underline">
          WhatsApp
        </a>
      </div>

      <div class="flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M19 4H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m-.67 2L12 10.75L5.67 6ZM19 18H5a1 1 0 0 1-1-1V7.25l7.4 5.55a1 1 0 0 0 .6.2a1 1 0 0 0 .6-.2L20 7.25V17a1 1 0 0 1-1 1"/></svg>
        </div>
        <p class="text-gray-700 dark:text-white font-medium">Entre em contato via Email</p>
        <a href="mailto:comunicacao@nutricandies.com" class="text-primaria dark:text-white mt-4 font-semibold hover:underline">
          comunicacao@nutricandies.com
        </a>
      </div>

      <div class="md:col-span-3 flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6" data-aos="fade-up">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M21 8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1.062A8 8 0 0 1 12 23v-2a6 6 0 0 0 6-6V9A6 6 0 0 0 6 9v7H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1.062a8.001 8.001 0 0 1 15.876 0zM7.76 15.785l1.06-1.696A5.97 5.97 0 0 0 12 15a5.97 5.97 0 0 0 3.18-.911l1.06 1.696A7.96 7.96 0 0 1 12 17a7.96 7.96 0 0 1-4.24-1.215"/></svg>
        </div>
        <p class="text-gray-700 dark:text-white font-medium text-center">
          Atendimento ao Consumidor<br>
          SAC: <a href="mailto:sac@nutricandies.com" class="text-primaria dark:text-white">sac@nutricandies.com</a><br>
          Varejo e Indústria: <a href="mailto:comercial@nutricandies.com" class="text-primaria dark:text-white">comercial@nutricandies.com</a><br>
          Dúvidas técnica-científicas? <a href="mailto:pesquisa@nutricandies.com" class="text-primaria dark:text-white">pesquisa@nutricandies.com</a>
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div class="flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 256 256"><g fill="none"><rect width="256" height="256" fill="url(#skillIconsInstagram0)" rx="60"/><rect width="256" height="256" fill="url(#skillIconsInstagram1)" rx="60"/><path fill="#fff" d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396s-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5s6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355s22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334s-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334"/><defs><radialGradient id="skillIconsInstagram0" cx="0" cy="0" r="1" gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)" gradientUnits="userSpaceOnUse"><stop stop-color="#fd5"/><stop offset=".1" stop-color="#fd5"/><stop offset=".5" stop-color="#ff543e"/><stop offset="1" stop-color="#c837ab"/></radialGradient><radialGradient id="skillIconsInstagram1" cx="0" cy="0" r="1" gradientTransform="matrix(22.25952 111.2061 -458.39518 91.75449 -42.881 18.441)" gradientUnits="userSpaceOnUse"><stop stop-color="#3771c8"/><stop offset=".128" stop-color="#3771c8"/><stop offset="1" stop-color="#60f" stop-opacity="0"/></radialGradient></defs></g></svg>
        </div>
        <a href="https://instagram.com" class="text-primaria dark:text-white font-semibold hover:underline">Instagram</a>
      </div>
      <div class="flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 128 128"><path fill="#0076b2" d="M116 3H12a8.91 8.91 0 0 0-9 8.8v104.42a8.91 8.91 0 0 0 9 8.78h104a8.93 8.93 0 0 0 9-8.81V11.77A8.93 8.93 0 0 0 116 3"/><path fill="#fff" d="M21.06 48.73h18.11V107H21.06zm9.06-29a10.5 10.5 0 1 1-10.5 10.49a10.5 10.5 0 0 1 10.5-10.49m20.41 29h17.36v8h.24c2.42-4.58 8.32-9.41 17.13-9.41C103.6 47.28 107 59.35 107 75v32H88.89V78.65c0-6.75-.12-15.44-9.41-15.44s-10.87 7.36-10.87 15V107H50.53z"/></svg>
        </div>
        <a href="https://linkedin.com" class="text-primaria dark:text-white font-semibold hover:underline">LinkedIn</a>
      </div>

      <div class="flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 64 64"><g fill-rule="evenodd"><g fill="#009345"><path d="M15.195 41.09h15.556v16.218c-1.869 0-3.743-.002-5.618.002c-2.602.004-5.209.072-7.807.004c-2.878-.076-5.05-1.424-6.395-3.984c-2.672-5.073-5.295-10.167-7.982-15.23c-1.301-2.446-1.232-4.717.388-7.01c1-1.414 1.817-2.956 2.808-4.594c-1.997-1.22-3.976-2.425-6.145-3.749c.424-.08.643-.156.863-.16c5.02-.059 10.05-.133 15.06-.121c.572.002 1.39.351 1.675.801c3.049 4.815 6.01 9.682 8.993 14.535c.027.051.004.132.004.403l-7.135-4.304l-4.27 7.186m14.208 1.501c-.166-.052-.271-.114-.377-.114c-4.682-.012-9.359-.027-14.04.008c-.321.004-.744.327-.931.623c-.646 1.015-1.194 2.092-1.807 3.131c-2.53 4.275.228 9.467 5.202 9.706c1.92.094 3.844.037 5.766.041c2.06.006 4.119 0 6.187 0z"/><path d="M11.416 45.45s3.764.792 3.815.841c.051.051 1.768 5.122 1.803 5.208c.035.083-1.803 5.203-1.803 5.203l-4-4l-1.443-5.546l1.632-1.702"/></g><path fill="#076735" d="M30.687 41.24v16.08c-2.183 0-4.362.002-6.545-.002c-2.029-.004-4.062.066-6.091-.047c-5.258-.288-8.171-6.523-5.498-11.655c.648-1.246 1.227-2.541 1.913-3.76c.196-.353.645-.744.979-.748c4.948-.043 9.895-.021 14.841 0c.112 0 .224.077.401.139"/><g fill="#009345"><path d="M33.23 11.478c-2.481 4.712-4.847 9.201-7.249 13.76c-4.814-2.536-9.515-5.01-14.35-7.558c.871-1.653 1.747-3.309 2.617-4.968c1.208-2.306 2.362-4.643 3.634-6.913C19.29 3.291 21.494 2 24.386 2c5.731 0 11.466.055 17.197.035c2.77-.001 4.748 1.108 6.02 3.61c.783 1.544 1.771 2.983 2.756 4.625c2.01-1.2 3.996-2.388 6.183-3.692c-.128.413-.163.643-.265.837c-2.29 4.471-4.561 8.95-6.911 13.386c-.267.506-.954 1.067-1.49 1.11c-5.678.452-11.364.806-17.05 1.184c-.057 0-.115-.059-.354-.187l7.131-4.308c-1.428-2.328-2.836-4.62-4.37-7.122m-7.95 11.871c.125-.123.23-.187.281-.28c2.187-4.136 4.381-8.269 6.533-12.428c.146-.28.057-.808-.119-1.11c-.596-1.048-1.295-2.033-1.93-3.062c-2.602-4.229-8.481-4.208-11.01.08c-.978 1.653-1.821 3.384-2.72 5.083c-.966 1.821-1.922 3.647-2.884 5.474c4.064 2.142 7.961 4.194 11.852 6.243"/><path d="M31.13 6.099s-2.454 2.96-2.522 2.983c-.07.021-5.357-.818-5.447-.83c-.093-.009-3.768-4.02-3.768-4.02l5.41-1.675l5.583 1.309l.744 2.235"/></g><path fill="#076735" d="M25.871 25.11c-4.67-2.459-9.348-4.925-14.231-7.495c1.021-1.93 2.033-3.858 3.051-5.786c.953-1.796 1.836-3.628 2.88-5.369c2.707-4.516 9.583-4.191 12.876.567c.798 1.155 1.679 2.269 2.438 3.443c.218.341.355.917.201 1.217c-2.269 4.396-4.59 8.764-6.905 13.13c-.053.1-.17.164-.31.29"/><g fill="#009345"><path d="m50.07 41.532l-7.895-13.404c4.692-2.761 9.27-5.457 13.978-8.229l2.848 4.841c1.326 2.237 2.707 4.452 3.969 6.724c1.391 2.518 1.332 5.071-.189 7.532c-3.02 4.875-6.077 9.722-9.07 14.607c-1.447 2.362-3.441 3.455-6.237 3.217c-1.724-.144-3.467-.062-5.383-.085l-.109 7.197c-.286-.321-.465-.476-.576-.666c-2.598-4.296-5.211-8.586-7.751-12.919c-.288-.494-.4-1.375-.155-1.85c2.598-5.067 5.291-10.09 7.957-15.12c.029-.047.11-.068.347-.207c-.027 2.794-.057 5.489-.086 8.331c2.728.014 5.42.022 8.356.035m-5.916-13.01c.037.171.037.292.089.385c2.368 4.04 4.729 8.08 7.136 12.09c.161.272.658.476 1.01.487c1.205.043 2.413-.035 3.618-.031c4.966.012 8.04-5 5.726-9.41c-.895-1.7-1.925-3.33-2.895-4.987q-1.565-2.666-3.139-5.334c-3.957 2.332-7.753 4.565-11.54 6.797"/><path d="M55.748 42.575s-1.228-3.642-1.212-3.713c.02-.07 3.516-4.123 3.574-4.197c.052-.074 5.399-1.089 5.399-1.089l-1.417 5.482l-4.053 4.061z"/></g><path fill="#076735" d="m42.34 28.11l13.859-8.161c1.108 1.881 2.219 3.758 3.318 5.64c1.026 1.752 2.119 3.468 3.05 5.271c2.417 4.68-1.474 10.354-7.254 10.654c-1.402.073-2.812.231-4.208.261c-.407.001-.972-.18-1.142-.47c-2.545-4.241-5.04-8.512-7.538-12.782c-.056-.095-.048-.231-.085-.413"/></g></svg>
        </div>
        <a href="https://eureciclo.com" class="text-primaria dark:text-white font-semibold hover:underline">Eu Reciclo</a>
      </div>

      <div class="md:col-span-3 flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6">
        <div class="text-4xl text-primaria mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="0.7em" height="1em" viewBox="0 0 256 367"><path fill="#34a853" d="M70.585 271.865a371 371 0 0 1 28.911 42.642c7.374 13.982 10.448 23.463 15.837 40.31c3.305 9.308 6.292 12.086 12.714 12.086c6.998 0 10.173-4.726 12.626-12.035c5.094-15.91 9.091-28.052 15.397-39.525c12.374-22.15 27.75-41.833 42.858-60.75c4.09-5.354 30.534-36.545 42.439-61.156c0 0 14.632-27.035 14.632-64.792c0-35.318-14.43-59.813-14.43-59.813l-41.545 11.126l-25.23 66.451l-6.242 9.163l-1.248 1.66l-1.66 2.078l-2.914 3.319l-4.164 4.163l-22.467 18.304l-56.17 32.432z"/><path fill="#fbbc04" d="M12.612 188.892c13.709 31.313 40.145 58.839 58.031 82.995l95.001-112.534s-13.384 17.504-37.662 17.504c-27.043 0-48.89-21.595-48.89-48.825c0-18.673 11.234-31.501 11.234-31.501l-64.489 17.28z"/><path fill="#4285f4" d="M166.705 5.787c31.552 10.173 58.558 31.53 74.893 63.023l-75.925 90.478s11.234-13.06 11.234-31.617c0-27.864-23.463-48.68-48.81-48.68c-23.969 0-37.735 17.475-37.735 17.475v-57z"/><path fill="#1a73e8" d="M30.015 45.765C48.86 23.218 82.02 0 127.736 0c22.18 0 38.89 5.823 38.89 5.823L90.29 96.516H36.205z"/><path fill="#ea4335" d="M12.612 188.892S0 164.194 0 128.414c0-33.817 13.146-63.377 30.015-82.649l60.318 50.759z"/></svg>
        </div>
        <p class="text-gray-700 dark:text-white font-medium text-center">
          Rua C-01, Q 01, L 05.S\N, Serra Dourada, Goianira-GO<br>
          CEP: 75371-66
        </p>
      </div>
    </div>

    <div class="flex flex-col items-center bg-white dark:bg-[#48489c] shadow-lg rounded-lg p-6 mt-12">
      <div class="text-4xl text-primaria mb-4">
        <i class="fas fa-bullhorn"></i>
      </div>
      <p class="text-gray-700 dark:text-white font-medium text-center">
        OUVIDORIA: <a href="mailto:ouvidoria@nutricandies.com" class="text-primaria dark:text-white">ouvidoria@nutricandies.com</a>
      </p>
    </div>
  </div>
</template>

<script>
// dark:bg-[#5253ae]
// dark:bg-[#48489c]
import FormContact from '@/components/Forms/FormContact.vue';
import FormSAC from '@/components/Forms/FormSAC.vue';
import FormOmbudsman from '@/components/Forms/FormOmbudsman.vue';

// definePageMeta({
//   colorMode: 'light'
// })

export default {
  data() {
    return {
      selectedForm: 'contact',
      formOptions: [
        { label: 'Contato', value: 'contact' },
        { label: 'SAC', value: 'sac' },
        { label: 'Ouvidoria', value: 'ombudsman' }
      ]
    };
  },
  computed: {
    getFormComponent() {
      switch (this.selectedForm) {
        case 'sac':
          return FormSAC;
        case 'ombudsman':
          return FormOmbudsman;
        default:
          return FormContact;
      }
    }
  }
};
</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Mulish:wght@400;600&display=swap');

body {
  font-family: 'Mulish', sans-serif;
}


.transition-all {
  transition: all 0.3s ease-in-out;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
