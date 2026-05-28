<script setup lang="ts">
import axios from 'axios'
import { reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  title: '',
  description: '',
})

const handleSubmit = async () => {
  console.log('PostsAdd: handleSubmit', form)
  const newPost = {
    title: form.title,
    description: form.description,
  }

  try {
    await axios.post('http://localhost:8080/posts', newPost)
    return router.push('/posts')
  } catch (error) {
    console.error('Error on posting data:', error)
  }
}
</script>

<template>
  <div class="center-container">
    <RouterLink :to="`/posts`" class="btn btn-green">Return to Posts</RouterLink>
    <div>
      <form @submit.prevent="handleSubmit">
        <label for="title">Title</label>
        <input v-model="form.title" type="text" id="title" name="title" placeholder="Title" />
        <label for="description">Description</label>
        <textarea v-model="form.description" id="description" name="description"></textarea>
        <button type="submit" class="btn btn-green">Submit</button>
      </form>
    </div>
  </div>
</template>