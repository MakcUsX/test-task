<template>
  <section class="black-page-task">
    <div class="position-relative overflow-hidden text-center bg-light">
      <div class="col-md-5 p-lg-5 mx-auto my-5">
        <h2 class="display-4 font-weight-normal">Pineapplepen</h2>
        <p class="lead font-weight-normal">
          Вам нужно будет постараться, чтобы забыть то, что увидите здесь
        </p>
      </div>
      <div class="product-device shadow-sm d-none d-md-block"></div>
      <div class="product-device product-device-2 shadow-sm d-none d-md-block"></div>
    </div>

    <footer class="footer">
      <div class="container">
        <span class="text-muted">
          Невероятный личностный опыт, восхитительное удовольствие.
          <a href="#">Pineapplepen</a>.
        </span>
      </div>
    </footer>
  </section>
</template>

<style scoped lang="scss">
.black-page-task {
  min-height: 620px;
  position: relative;
  overflow: hidden;
  background: #000000;
  color: #ffffff;
  border-radius: 2px;
}

.position-relative {
  position: relative;
}

.overflow-hidden {
  overflow: hidden;
}

.text-center {
  text-align: center;
}

.bg-light {
  background: transparent;
}

.p-lg-5 {
  padding: 48px;
}

.mx-auto {
  margin-right: auto;
  margin-left: auto;
}

.my-5 {
  margin-top: 48px;
  margin-bottom: 48px;
}

.col-md-5 {
  width: min(100%, 520px);
  position: relative;
  z-index: 1;
}

.display-4 {
  margin: 0;
  font-size: 56px;
  line-height: 1.2;
}

.lead {
  margin: 16px 0 0;
  font-size: 20px;
  line-height: 1.5;
}

.font-weight-normal {
  font-weight: 400;
}

.product-device {
  position: absolute;
  right: 10%;
  bottom: -30%;
  width: 300px;
  height: 540px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 21px;
  transform: rotate(30deg);
}

.product-device::before {
  content: '';
  position: absolute;
  top: 10%;
  right: 10px;
  bottom: 10%;
  left: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 5px;
}

.product-device-2 {
  top: -25%;
  right: auto;
  bottom: auto;
  left: 8%;
  background: rgba(255, 255, 255, 0.05);
}

.shadow-sm {
  box-shadow: 0 2px 8px rgba(255, 255, 255, 0.14);
}

.footer {
  position: absolute;
  right: 0;
  bottom: 14px;
  left: 0;
  background: transparent;
  text-align: center;
}

.container {
  width: min(100%, 960px);
  margin: 0 auto;
  padding: 0 16px;
}

.text-muted {
  color: rgba(255, 255, 255, 0.72);
}

.text-muted a {
  color: #ffffff;
  text-decoration: none;
}

.text-muted a:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .black-page-task {
    min-height: 540px;
  }

  .p-lg-5 {
    padding: 32px 16px;
  }

  .display-4 {
    font-size: 40px;
  }

  .lead {
    font-size: 18px;
  }

  .d-none {
    display: none;
  }
}
</style>
