<template>
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-16">
        <div class="text-center mb-16">
            <div class="text-center mb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-4xl font-bold text-gray-900 mb-4">{{ history[0].title }}</h2>
                <p class="text-lg text-gray-600">{{ history[0].subtitle }}</p>
            </div>

            <div class="space-y-16">
                <div v-for="(item, index) in timelineEvents" :key="item.year" 
                     :class="`w-full ${index % 2 === 1 ? 'bg-white' : 'bg-primaria'}`">
                    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div :class="`flex flex-col md:flex-row gap-8 items-center py-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`">
                            <div class="flex-1 w-full">
                                <div class="relative group">
                                    <img :src="item.image" :alt="item.title"
                                        class="rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-105 w-full h-64 object-cover" />
                                    <div class="absolute -bottom-4 -right-4 bg-sec rounded-full p-4 shadow-lg">
                                        <div class="flex items-center gap-2">
                                            <span class="font-bold text-xl text-gray-900">{{ item.year }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="flex-1 w-full space-y-4">
                                <p :class="`text-lg leading-relaxed ${index % 2 === 1 ? 'text-primaria' : 'text-white'}`">
                                    {{ item.description }}
                                </p>
                                <div :class="`w-20 h-1 rounded ${index % 2 === 1 ? 'bg-primaria' : 'bg-white'}`"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const history = ref(null);
const { data: his } = await useFetch("https://api.nutricandies.com/api/impact/our-story");
history.value = his.value['data'];

const timelineEvents = ref(null);
const { data: timeline } = await useFetch("https://api.nutricandies.com/api/impact/our-story-events");
timelineEvents.value = timeline.value['data'];
</script>