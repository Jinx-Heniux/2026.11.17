<template>
  <label><span>搜索：</span><input type="text" v-model="searchTerm" /> </label>
  <label>
    <span>类别：</span>
    <select v-model="category">
      <option value="default">默认</option>
      <option value="fontend">前端</option>
      <option value="backend">后端</option>
      <option value="fullstack">全栈</option>
    </select>
  </label>
</template>
<script setup>
const [searchTerm, searchTermModifiers] = defineModel("searchTerm", {
  set(value) {
    if (searchTermModifiers.lc) {
      return value.toLowerCase();
    }
    return value;
  },
});
console.log(searchTermModifiers);
const category = defineModel("category");
</script>
<style scoped>
label {
  display: block;
  margin-bottom: 20px;
}

input {
  padding: 8px 14px;
  border: 1px solid hsl(280deg, 50%, 50%);
  border-radius: 4px;
  outline: none;
  background: hsl(280deg, 50%, 30%, 0.2);
  color: white;
}

select {
  border: 1px solid hsl(280deg, 50%, 50%);
  background: none;
  color: white;
  padding: 6px;
  border-radius: 4px;
}
</style>
