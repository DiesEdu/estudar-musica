<template>
  <div id="app">
    <!-- Animated Background -->
    <div class="animated-bg">
      <div class="music-note" style="position: absolute; top: 10%; left: 10%; font-size: 5rem">
        🎵
      </div>
      <div
        class="music-note"
        style="position: absolute; top: 60%; right: 10%; font-size: 4rem; animation-delay: 1s"
      >
        🎸
      </div>
      <div
        class="music-note"
        style="position: absolute; top: 30%; right: 30%; font-size: 6rem; animation-delay: 2s"
      >
        🎹
      </div>
      <div
        class="music-note"
        style="position: absolute; bottom: 20%; left: 20%; font-size: 3rem; animation-delay: 1.5s"
      >
        🎷
      </div>
    </div>

    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-dark mb-4">
      <div class="container">
        <router-link class="navbar-brand" to="/"> 🎵 MelodyMaster </router-link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/">🏠 Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/courses">📚 Courses</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/dashboard">📊 Dashboard</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useMusicStore } from "./stores/music";

const musicStore = useMusicStore();

onMounted(() => {
  musicStore.loadSampleData();
});
</script>
