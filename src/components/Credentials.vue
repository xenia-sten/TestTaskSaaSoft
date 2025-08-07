<script setup lang="ts">
import type { Account } from "../interfaces/Account";
import { ref, computed } from "vue";

const props = defineProps<{
  accountObj: Account;
}>();

const emit = defineEmits<{
  (e: "update", account: Account): void;
  (e: "delete", account: Account): void;
}>();

const labels = ref(
  props.accountObj.label.map((label) => label.text).join("; ")
);

const updateAccount = () => {
  if (!isRequiredFieldEmpty) {
    const updatedLabels = labels.value
      .split("; ")
      .map((text) => ({ text: text.trim() }));
    const updatedAccount = { ...props.accountObj, label: updatedLabels };
    console.log(updatedAccount);
    emit("update", updatedAccount);
  }
};

const deleteAccount = () => {
  emit("delete", props.accountObj);
};

const isRequiredFieldEmpty = computed(() => {
  if (props.accountObj.recordType === "local") {
    return !props.accountObj.login || !props.accountObj.password;
  } else return !props.accountObj.login;
});
</script>

<template>
  <div>
    <form class="row justify-content-start">
      <div class="col">
        <input
          type="text"
          class="form-control"
          placeholder="Значение"
          v-model="labels"
          @blur="updateAccount"
          maxlength="50"
        />
      </div>
      <div class="col-2">
        <select
          class="form-select"
          v-model="accountObj.recordType"
          @change="updateAccount"
        >
          <option value="local">Локальная</option>
          <option value="ldap">LDAP</option>
        </select>
      </div>
      <div
        :class="{
          'col-6': accountObj.recordType != 'local',
          col: accountObj.recordType == 'local',
        }"
      >
        <input
          type="text"
          class="form-control"
          :class="{ 'is-invalid': isRequiredFieldEmpty }"
          placeholder="Значение"
          v-model="accountObj.login"
          @blur="updateAccount"
          maxlength="100"
        />
      </div>
      <div class="col" v-if="accountObj.recordType == 'local'">
        <input
          type="password"
          class="form-control"
          :class="{ 'is-invalid': isRequiredFieldEmpty }"
          placeholder="Пароль"
          v-model="accountObj.password"
          @blur="updateAccount"
          maxlength="100"
        />
      </div>
      <button
        type="button"
        class="btn btn-outline-danger col-1"
        @click="deleteAccount"
      >
        Delete
      </button>
    </form>
  </div>
</template>

<style scoped>
form {
  margin-bottom: 15px;
}
.is-invalid {
  border-color: red;
}
</style>
