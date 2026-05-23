<template>
  <div id="app">
    <router-view />
  </div>
</template>
<script>
import { currentRoutes } from "./router/index";
export default {
  created() {
    currentRoutes();
  },
};
</script>>
<style>
html,
body {
  padding: 0;
  margin: 0;
  width: 100%;
  height: 100%;
}
</style>
