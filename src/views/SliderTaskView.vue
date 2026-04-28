<template>
  <section class="slider-task">
    <ul class="cards-track">
      <li v-for="product in products" :key="product.id" class="card">
        <div
          class="card-image"
          :style="{ background: product.imageBg }"
          aria-hidden="true"
        ></div>
        <p class="card-title">{{ product.title }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup>
const products = [
  {
    id: 'amenhotep-cherry',
    title:
      'Набор настольный BESTAR «Amenhotep» из дерева, 8 предметов, двойной поток, светлая вишня',
    imageBg:
      'linear-gradient(135deg, #2c2f36 0%, #3e4148 55%, #5a4e44 100%)',
  },
  {
    id: 'charon-mahogany',
    title:
      'Набор настольный BESTAR «Charon» из дерева, 7 предметов, двойной поток, красное дерево',
    imageBg:
      'linear-gradient(135deg, #4a1a1d 0%, #6b2025 55%, #2d1517 100%)',
  },
  {
    id: 'charon-walnut',
    title:
      'Набор настольный BESTAR «Charon» из дерева, 7 предметов, двойной поток, орех',
    imageBg:
      'linear-gradient(135deg, #2f2520 0%, #4f3a2b 55%, #6e5640 100%)',
  },
  {
    id: 'hercules-mahogany',
    title:
      'Набор настольный BESTAR «Hercules» из дерева, 5 предметов, двойной поток, красное дерево',
    imageBg:
      'linear-gradient(135deg, #5a1418 0%, #7a1f25 55%, #3a0d10 100%)',
  },
  {
    id: 'hercules-walnut',
    title:
      'Набор настольный BESTAR «Hercules» из дерева, 5 предметов, двойной поток, орех',
    imageBg:
      'linear-gradient(135deg, #3a2a1f 0%, #5e4631 55%, #7d6248 100%)',
  },
  {
    id: 'anubis-cherry',
    title:
      'Набор настольный BESTAR «Anubis» из дерева, 6 предметов, двойной поток, светлая вишня',
    imageBg:
      'linear-gradient(135deg, #2a2d33 0%, #46494f 55%, #6a564b 100%)',
  },
  {
    id: 'osiris-walnut',
    title:
      'Набор настольный BESTAR «Osiris» из дерева, 9 предметов, двойной поток, орех',
    imageBg:
      'linear-gradient(135deg, #332720 0%, #5a4030 55%, #80624a 100%)',
  },
]
</script>

<style scoped lang="scss">
.slider-task {
  background: #ffffff;
  border: 1px solid #e6e6e6;
  border-radius: 2px;
  padding: 16px;
}

.cards-track {
  list-style: none;
  margin: 0;
  padding: 0 16px 12px;
  display: flex;
  gap: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-color: var(--slider-strip-accent) #e6e6e6;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #e6e6e6;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--slider-strip-accent);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #7a0c1b;
  }
}

.card {
  flex: 0 0 220px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border: 1px solid #ececec;
  border-radius: 2px;
  padding: 12px;
  background: #ffffff;
}

.card-image {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 2px;
}

.card-title {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  color: var(--slider-strip-accent);
}
</style>
