<template>
  <section class="form-task">
    <div class="title-row">
      <h2>Заполните поля</h2>
      <p>ну пожалуйста</p>
    </div>

    <form class="form-card" @submit.prevent="submitForm">
      <section class="block block-main">
        <h3>Основное</h3>

        <label class="line">
          <span>Имя</span>
          <input v-model="form.fullName" type="text" placeholder="по паспорту" />
        </label>

        <label class="line">
          <span>Цвет вашего настроения</span>
          <input v-model="form.moodColor" class="color-input" type="color" />
        </label>
      </section>

      <section class="block block-extra">
        <h3>Дополнительное</h3>
        <label class="line">
          <span>Комментарий</span>
          <textarea
            v-model="form.comment"
            rows="3"
            placeholder="Напишите хоть что-нибудь.
Если хотите, конечно."
          ></textarea>
        </label>
      </section>

      <section class="block block-footer">
        <label class="choice">
          <input v-model="form.uselessChoice" type="radio" name="random" />
          <span>Ну а тут просто полежит радиобатон</span>
        </label>

        <label class="choice agree">
          <input v-model="form.agreement" type="checkbox" />
          <span>
            Соглашаюсь на всё, что бы вы не придумали и осознаю, что это может
            означать <a href="#">что угодно</a>
          </span>
        </label>

        <button type="submit">Отправить все мои данные</button>
      </section>
    </form>
  </section>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  fullName: '',
  moodColor: '#1e18ff',
  comment: '',
  uselessChoice: false,
  agreement: true,
})

function submitForm() {}
</script>

<style scoped lang="scss">
.form-task {
  background: #dddde2;
  border: 1px solid #d4d4da;
  border-radius: 3px;
  padding: 26px 32px 36px;
  box-shadow: inset 0 0 0 1px #e6e6eb;

  .title-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 18px;
    color: #1a2940;

    h2 {
      margin: 0;
      font-size: 26px;
      font-weight: 700;
    }

    p {
      margin: 0;
      font-size: 14px;
      font-weight: 700;
    }
  }

  .form-card {
    max-width: 640px;
    margin: 0 auto;
    background: #f4f4f4;
    border: 1px solid #cbcbcb;
    box-shadow: 0 2px 0 #c5c5c5, 0 4px 10px rgba(0, 0, 0, 0.08);
  }

  .block {
    padding: 16px 24px;

    h3 {
      margin: 0 0 12px var(--form-left-offset);
      font-size: 20px;
      font-weight: 400;
      color: var(--form-base-text);
    }
  }

  .block-main {
    background: linear-gradient(90deg, #f3f3f3, #ececec);
  }

  .block-extra {
    background: #f1eec4;
  }

  .block-footer {
    display: grid;
    gap: 10px;
    background: linear-gradient(90deg, #f0f0f2, #ebebee);
  }

  .line {
    display: grid;
    grid-template-columns: 160px 1fr;
    align-items: center;
    gap: 14px;
    margin-bottom: 8px;

    span {
      text-align: right;
      color: var(--form-base-text);
      font-size: var(--form-field-font-size);
    }
  }

  input,
  textarea {
    width: 100%;
    font-family: inherit;
    font-size: var(--form-field-font-size);
    color: var(--form-base-text);
    border: 1px solid #cbcbcb;
    background: #f6f6f6;
    padding: 6px 10px;
  }

  textarea {
    resize: vertical;
    min-height: 66px;
  }

  .color-input {
    width: 56px;
    height: 28px;
    padding: 2px;
  }

  .choice {
    margin-left: var(--form-left-offset);
    display: flex;
    align-items: flex-start;
    gap: 8px;
    color: var(--form-base-text);
    font-size: var(--form-field-font-size);
    line-height: 1.3;

    input {
      width: 14px;
      height: 14px;
      margin-top: 3px;
      padding: 0;
      flex-shrink: 0;
    }
  }

  .agree a {
    color: #2f39a8;
  }

  button {
    margin: 6px 0 10px var(--form-left-offset);
    justify-self: start;
    border: none;
    border-radius: 4px;
    padding: 8px 18px;
    font-size: 16px;
    font-weight: 700;
    color: #ffffff;
    background: linear-gradient(180deg, #9f8dff, #5f48df);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 2px 4px rgba(0, 0, 0, 0.2);
    cursor: pointer;

    &:hover {
      background: linear-gradient(180deg, #a899ff, #5a43d0);
    }
  }
}

@media (max-width: 720px) {
  .form-task {
    padding: 20px;

    .title-row {
      h2 {
        font-size: 20px;
      }

      p {
        font-size: 13px;
      }
    }

    .block {
      padding: 14px 16px;

      h3 {
        margin-left: 0;
        font-size: 18px;
      }
    }

    .line {
      grid-template-columns: 1fr;
      gap: 6px;

      span {
        text-align: left;
      }
    }

    .choice,
    button {
      margin-left: 0;
    }
  }
}
</style>
