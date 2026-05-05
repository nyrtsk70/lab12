<template>
  <div id="app">
    <nav>
      <RouterLink to="/"> Главная</RouterLink>
      <RouterLink to="/api">API Данные</RouterLink>
      <RouterLink to="/form"> Форма</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>

<style>
#app {
  font-family: Arial, sans-serif;
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}
nav {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  background: #eee;
  padding: 10px;
  border-radius: 8px;
}
nav a {
  text-decoration: none;
  color: #333;
  font-weight: bold;
  padding: 5px 10px;
}
nav a.router-link-active {
  color: #42b883;
  border-bottom: 2px solid #42b883;
}
</style>