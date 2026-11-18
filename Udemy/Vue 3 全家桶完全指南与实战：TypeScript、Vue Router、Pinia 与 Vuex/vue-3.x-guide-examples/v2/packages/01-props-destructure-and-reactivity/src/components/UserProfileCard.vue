<script setup>
import { watch } from "vue";

/**
 * 1. 直接解构 defineProps
 * 2. 可以在解构时写默认值
 * 3. 编译器仍然可以保持响应性
 */
const {
  name = "Anonymous User",
  email = "unknown@example.com",
  isOnline = false,
} = defineProps({
  name: String,
  email: String,
  isOnline: Boolean,
});

/* ================================
   ❌ 常见坑（不要这样写）
   ================================ */

// 坑 1：先保存到变量中，例如 props，再解构（默认值也救不了）
// const props = defineProps({ name: String, email: String, isOnline: Boolean });
// const {
//   name = "Anonymous User",
//   email = "unknown@example.com",
//   isOnline = false,
// } = props;
// 👉 普通 JS 解构，响应性丢失

// 坑 2：结构出来的不是 ref
console.log(isOnline);
// isOnline = false; // 报错
// 👉 props 只读，也不是 ref

/* ================================
   watch 的正确 / 错误用法
   ================================ */

/**
 * ✅ 正确：必须用 getter
 */
watch(
  () => isOnline,
  (newVal) => {
    console.log("✅ 用户在线状态变化：", newVal);
  }
);

/**
 * ❌ 直接 watch 解构变量，报错
 */
// watch(isOnline, (newVal) => {
//   console.log("✅ 用户在线状态变化：", newVal);
// });
</script>

<template>
  <div class="card">
    <h2 class="name">{{ name }}</h2>
    <p class="email">{{ email }}</p>
    <span class="status" :class="{ online: isOnline, offline: !isOnline }">
      {{ isOnline ? "🟢 在线" : "⚫ 离线" }}
    </span>
  </div>
</template>

<style scoped>
.card {
  background: #1a1a1a;
  padding: 32px 40px;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  text-align: center;
  width: 320px;
}

.name {
  color: #fff;
  font-size: 22px;
  margin-bottom: 8px;
}

.email {
  color: #aaa;
  font-size: 14px;
  margin-bottom: 20px;
}

.status {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
}

.status.online {
  background: #1f7a4d;
  color: #d2ffe8;
}

.status.offline {
  background: #444;
  color: #ccc;
}
</style>
