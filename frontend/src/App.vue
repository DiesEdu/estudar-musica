<template>
  <div id="app">
    <div class="animated-bg" aria-hidden="true">
      <div class="bg-orb orb-one"></div>
      <div class="bg-orb orb-two"></div>
      <div class="bg-orb orb-three"></div>
      <div class="music-note note-one">&#9835;</div>
      <div class="music-note note-two">&#9833;</div>
      <div class="music-note note-three">&#9834;</div>
      <div class="music-note note-four">&#9836;</div>
    </div>

    <nav class="navbar navbar-expand-lg mb-4 app-nav">
      <div class="container">
        <router-link class="navbar-brand" to="/">MelodyMaster</router-link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/courses">Courses</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/dashboard">Dashboard</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="app-main">
      <router-view v-slot="{ Component, route }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </transition>
      </router-view>
    </main>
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
