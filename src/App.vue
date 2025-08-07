<script setup lang="ts">
import Credentials from "./components/Credentials.vue";
import type { Account } from "./interfaces/Account";
import { useAccountStore } from "./stores/useAccountStore";

const store = useAccountStore();
const accounts = store.accounts;

const handleUpdate = (updatedAccount: Account) => {
  store.updateAccount(updatedAccount);
};

const addAccount = () => {
  store.addAccount();
};

const deleteAccount = (deletedAccount: Account) => {
  store.deleteAccount(deletedAccount);
};
</script>

<template>
  <div class="container col my-3">
    <div class="row justify-content-start align-items-center">
      <h4 class="py-4" style="width: auto">Учетные записи</h4>
      <button
        type="button"
        @click="addAccount"
        style="
          border: none;
          background: none;
          padding: 0;
          width: auto;
          margin-left: 15px;
        "
      >
        <img
          src="/plus.svg"
          alt="Кнопка"
          style="width: 40px; height: 40px"
        />
      </button>
    </div>
    <div class="row justify-content-start align-items-center mb-3" style="background-color: #f0f4f9; border-radius: 10px;">
      <img
          src="/Question.svg"
          alt="Кнопка"
          style="width: 50px; height: 50px"
        />
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
    </div>
    <div class="row justify-content-start">
      <div class="label col-3">Метки</div>
      <div class="label col-2">Тип записи</div>
      <div class="label col-3">Логин</div>
      <div class="label col-1">Пароль</div>
    </div>
    <ul v-if="accounts.length > 0">
      <li v-for="account in accounts" :key="account.id">
        <Credentials
          :accountObj="account"
          @update="handleUpdate"
          @delete="deleteAccount"
        />
      </li>
    </ul>
  </div>
</template>

<style scoped>
.label {
  margin-bottom: 10px;
  color: grey;
  font-size: small;
}
ul {
  list-style-type: none;
  padding-left: 0rem;
  
}
</style>
