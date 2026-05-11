<template>
  <div class="container" v-if="lesson && course">
    <nav aria-label="breadcrumb" class="animate-rise">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <router-link to="/courses" class="text-white">Courses</router-link>
        </li>
        <li class="breadcrumb-item">
          <router-link :to="'/course/' + course.id" class="text-white">{{ course.title }}</router-link>
        </li>
        <li class="breadcrumb-item active text-light">{{ lesson.title }}</li>
      </ol>
    </nav>

    <div class="row stagger-grid">
      <div class="col-md-8">
        <div class="card surface-card mb-4">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
              <div>
                <h2 class="mb-1">{{ lesson.title }}</h2>
                <span class="badge" :class="getTypeClass(lesson.type)">{{ lesson.type }}</span>
                <span class="ms-2 text-soft">{{ lesson.duration }}</span>
              </div>
              <div v-if="musicStore.userProgress[lesson.id]?.completed">
                <span class="badge bg-success p-2">Completed</span>
                <br />
                <small class="text-soft">Score: {{ musicStore.userProgress[lesson.id]?.score }}%</small>
              </div>
            </div>

            <div v-if="lesson.type === 'video'" class="mb-4">
              <div class="ratio ratio-16x9 rounded mb-3 overflow-hidden" :style="{ background: course.gradient }">
                <div class="d-flex align-items-center justify-content-center text-white">
                  <div class="text-center">
                    <div style="font-size: 4rem">&#9654;</div>
                    <h4>Video Lesson Placeholder</h4>
                    <p class="mb-0">Video content for {{ lesson.title }}</p>
                  </div>
                </div>
              </div>
              <div class="p-3 rounded surface-muted">
                <h5>Lesson Notes</h5>
                <ul class="mb-0">
                  <li>Key concepts from this lesson</li>
                  <li>Practice exercises to try</li>
                  <li>Common mistakes to avoid</li>
                </ul>
              </div>
            </div>

            <div v-if="lesson.type === 'interactive'" class="mb-4">
              <div class="p-4 rounded surface-muted mb-3">
                <h5>Interactive Exercise</h5>
                <p>Practice what you've learned with this quick exercise.</p>
                <div class="mt-3">
                  <label class="form-label">Select the correct note:</label>
                  <div class="d-flex gap-2 flex-wrap">
                    <button class="btn btn-outline-primary" @click="checkAnswer('A')">A</button>
                    <button class="btn btn-outline-primary" @click="checkAnswer('C')">C</button>
                    <button class="btn btn-outline-primary" @click="checkAnswer('E')">E</button>
                    <button class="btn btn-outline-primary" @click="checkAnswer('G')">G</button>
                  </div>
                  <div v-if="showAnswer" class="mt-2">
                    <span :class="answerCorrect ? 'text-success' : 'text-danger'">
                      {{ answerCorrect ? "Correct" : "Try again" }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="lesson.type === 'practice'" class="mb-4">
              <div class="p-4 rounded surface-muted">
                <h5>Practice Session</h5>
                <p>Follow along with these practice exercises:</p>
                <div class="mt-3">
                  <div class="mb-2">Exercise 1: Basic Scale Practice</div>
                  <div class="mb-2">Exercise 2: Rhythm Patterns</div>
                  <div class="mb-2">Exercise 3: Chord Transitions</div>
                </div>
              </div>
            </div>

            <div class="text-center mt-4">
              <button
                v-if="!musicStore.userProgress[lesson.id]?.completed"
                class="btn btn-custom btn-lg"
                @click="completeCurrentLesson"
              >
                Complete Lesson
              </button>
              <button v-else class="btn btn-outline-success btn-lg" @click="resetLesson">
                Review Lesson Again
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card surface-card">
          <div class="card-header">
            <h5 class="mb-0">Course Lessons</h5>
          </div>
          <div class="card-body p-0">
            <div class="list-group list-group-flush glass-list">
              <router-link
                v-for="currentLesson in course.lessons"
                :key="currentLesson.id"
                :to="'/course/' + course.id + '/lesson/' + currentLesson.id"
                class="list-group-item list-group-item-action"
                :class="{ active: currentLesson.id === lesson.id }"
              >
                <div class="d-flex align-items-center">
                  <span v-if="musicStore.userProgress[currentLesson.id]?.completed" class="me-2">
                    &#10003;
                  </span>
                  <span v-else class="me-2">&#9675;</span>
                  {{ currentLesson.title }}
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useMusicStore } from "../stores/music";

const props = defineProps({
  courseId: String,
  lessonId: String,
});

const musicStore = useMusicStore();
const showAnswer = ref(false);
const answerCorrect = ref(false);

const course = computed(() => {
  return musicStore.getCourseById(props.courseId);
});

const lesson = computed(() => {
  return musicStore.getLesson(props.courseId, props.lessonId);
});

function completeCurrentLesson() {
  const score = Math.floor(Math.random() * 20) + 80;
  musicStore.completeLesson(lesson.value.id, score);
  alert(`Congratulations! You've completed this lesson with a score of ${score}%.`);
}

function resetLesson() {
  if (confirm("Do you want to reset this lesson?")) {
    delete musicStore.userProgress[lesson.value.id];
  }
}

function checkAnswer(note) {
  showAnswer.value = true;
  answerCorrect.value = note === "C";
}

function getTypeClass(type) {
  const classes = {
    video: "bg-primary",
    interactive: "bg-warning text-dark",
    practice: "bg-success",
  };
  return classes[type] || "bg-secondary";
}
</script>
