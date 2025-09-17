<template>
  <div class="text-center my-3">
    <h2>{{ title }}</h2>
    <img :src="image" alt="" class="img-fluid my-2" />
    <p>{{ text }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  image: String,
  text: String
})
</script>
