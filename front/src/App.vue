<template>
  <header>
    <h1>GESTION D'EVENEMENTS MUSICAUX</h1>
  </header>
  <div class="main-container">
    <nav class="navbar navbar-expand navbar-light bg-light">
      <div class="container">
        <router-link to="/accueil" class="nav-link">Accueil</router-link>
        <router-link to="/concerts" class="nav-link">Evènements</router-link>
        <router-link to="/artistes" class="nav-link">Artistes</router-link>
        <router-link to="/about" class="nav-link">A propos</router-link>
      </div>
    </nav>
    <main class="container my-3">
      <router-view />
    </main>
  </div>
</template>
<style scoped>
  .main-container {
    height: 100vh;
    width: 1200px;
    background-color: #eaa9a9;
    margin-left: auto;
    margin-right: auto;
 }

  header {
    height: 70px;
    background-color: gray;
    width: 1200px;
    margin-left: auto;
    margin-right: auto;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  h1 {
    font-size: 2rem;
    font-weight: bold;
  }
</style>
