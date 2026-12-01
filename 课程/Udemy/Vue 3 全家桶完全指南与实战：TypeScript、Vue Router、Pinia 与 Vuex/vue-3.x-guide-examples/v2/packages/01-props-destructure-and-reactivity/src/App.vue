<template>
  <div class="page">
    <UserProfileCard
      :name="user.name"
      :email="user.email"
      :is-online="user.isOnline"
    />

    <button class="toggle" @click="toggleStatus">切换在线状态</button>
  </div>
</template>

<script setup>
import { ref } from "vue";
import UserProfileCard from "./components/UserProfileCard.vue";

// 模拟服务端返回的用户数据
const user = ref({
  name: "Alice Zhang",
  email: "alice@example.com",
  isOnline: true,
});

function toggleStatus() {
  user.value.isOnline = !user.value.isOnline;
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #0d0d0d;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.toggle {
  background: #222;
  color: #fff;
  border: 1px solid #333;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
}

.toggle:hover {
  background: #333;
}
</style>
