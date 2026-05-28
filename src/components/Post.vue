<script setup lang="ts">
import axios from 'axios'
import { defineProps } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

const { post } = defineProps<{
  post: {
    id: string
    title: string
    description: string
  }
}>()

const deletePost = async (postId: string) => {
  try {
    const confirmDelete = window.confirm('Are you sure you want to delete this posts?')
    if (confirmDelete) {
      await axios.delete(`http://localhost:8080/posts/${postId}`)
      router.push('/posts')
    }
  } catch (error) {
    console.error('Error deleting post: ', error)
  }
}
</script>

<template>
  <tr>
    <td>{{ post.id }}</td>
    <td>{{ post.title }}</td>
    <td>
      <RouterLink :to="`/posts/${post.id}`" class="btn btn-green">O</RouterLink>
      <RouterLink :to="`/posts/edit/${post.id}`" class="btn btn-blue">/</RouterLink>
      <button @click="deletePost(post.id)" class="btn btn-red">X</button>
    </td>
  </tr>
</template>