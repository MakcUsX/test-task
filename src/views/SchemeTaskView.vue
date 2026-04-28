<template>
  <section class="scheme-task">
    <div class="scheme-canvas">
      <h2>Масоны Самсона</h2>

      <div class="box top-left">Алликсаар</div>
      <div class="box mid-left">Станислав<br />Клитотехнис</div>
      <div class="box mid-center-1">Людмила<br />Водолазская</div>
      <div class="box mid-center-2">Ольга Боргдорф</div>
      <div class="box low-center">Сергей Брус</div>
      <div class="box bottom-left-1">Игорь Зверёк</div>
      <div class="box bottom-left-2">Антон Строй</div>

      <div class="box top-right-1">Ду Хаст<br />Вячеславович</div>
      <div class="box top-right-2">Анастасия Ширинкина</div>
      <div class="box top-right-3">Александр Троян</div>
      <div class="box right-mid-1">Дмитрий Возигнуй</div>
      <div class="box right-mid-2">Кристина Болтушкина</div>
      <div class="box right-mid-3">Максим Висолькин</div>

      <div class="line v1"></div>
      <div class="line v2"></div>
      <div class="line v3"></div>
      <div class="line v4"></div>
      <div class="line v5"></div>
      <div class="line v6"></div>
      <div class="line v7"></div>

      <div class="line h1 arrow-left"></div>
      <div class="line h2 arrow-left"></div>
      <div class="line h3 arrow-left"></div>
      <div class="line h4 arrow-left"></div>
      <div class="line h5 arrow-left"></div>
      <div class="line h6"></div>
      <div class="line h7"></div>
      <div class="line h8"></div>
      <div class="line h9"></div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.scheme-task {
  overflow: auto;
  border: 1px solid #1f2630;
}

.scheme-canvas {
  position: relative;
  width: 985px;
  height: 761px;
  background: #2f3745;
  color: #ffffff;
}

h2 {
  margin: 10px 0 0 22px;
  font-size: 30px;
  font-weight: 300;
}

.box {
  position: absolute;
  min-height: 40px;
  padding: 10px 12px;
  background: #f6f6f6;
  color: #111725;
  text-align: center;
  font-size: 14px;
  line-height: 1.28;
}

.top-left,
.mid-left,
.mid-center-1,
.mid-center-2,
.low-center,
.bottom-left-1,
.bottom-left-2,
.top-right-1,
.top-right-2,
.top-right-3,
.right-mid-1,
.right-mid-2,
.right-mid-3 {
  width: var(--scheme-node-width);
}

.top-left {
  top: 95px;
  left: 22px;
}

.mid-left {
  top: 228px;
  left: 142px;
}

.mid-center-1 {
  top: 310px;
  left: 262px;
}

.mid-center-2 {
  top: 392px;
  left: 262px;
}

.low-center {
  top: 575px;
  left: 262px;
}

.bottom-left-1 {
  top: 635px;
  left: 142px;
}

.bottom-left-2 {
  top: 697px;
  left: 142px;
}

.top-right-1 {
  top: 85px;
  left: 742px;
}

.top-right-2 {
  top: 167px;
  left: 742px;
}

.top-right-3 {
  top: 238px;
  left: 742px;
}

.right-mid-1 {
  top: 392px;
  left: 742px;
}

.right-mid-2 {
  top: 484px;
  left: 742px;
}

.right-mid-3 {
  top: 546px;
  left: 742px;
}

.line {
  position: absolute;
  background: var(--scheme-line-color);

  &.arrow-left::before {
    content: '';
    position: absolute;
    left: -5px;
    top: 50%;
    transform: translateY(-50%);
    border: 5px solid transparent;
    border-right-color: var(--scheme-line-color);
  }
}

.v1,
.v2,
.v3,
.v4,
.v5,
.v6,
.v7 {
  width: 1px;
}

.h1,
.h2,
.h3,
.h4,
.h5,
.h6,
.h7,
.h8,
.h9 {
  height: 1px;
}

.v1 {
  left: 121px;
  top: 135px;
  height: 584px;
}

.v2 {
  left: 242px;
  top: 290px;
  height: 307px;
}

.v3 {
  left: 722px;
  top: 116px;
  height: 72px;
}

.v4 {
  left: 722px;
  top: 412px;
  height: 156px;
}

.v5 {
  left: 962px;
  top: 412px;
  height: 156px;
}

.v6 {
  left: 121px;
  top: 635px;
  height: 42px;
}

.v7 {
  left: 242px;
  top: 392px;
  height: 42px;
}

.h1 {
  left: 222px;
  top: 116px;
  width: 520px;
}

.h2 {
  left: 342px;
  top: 259px;
  width: 400px;
}

.h3 {
  left: 462px;
  top: 413px;
  width: 280px;
}

.h4 {
  left: 942px;
  top: 413px;
  width: 20px;
}

.h5 {
  left: 942px;
  top: 567px;
  width: 20px;
}

.h6 {
  left: 121px;
  top: 259px;
  width: 21px;
}

.h7 {
  left: 121px;
  top: 656px;
  width: 21px;
}

.h8 {
  left: 722px;
  top: 188px;
  width: 20px;
}

.h9 {
  left: 242px;
  top: 331px;
  width: 20px;
}
</style>
