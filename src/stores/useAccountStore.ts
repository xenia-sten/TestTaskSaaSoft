import { defineStore } from "pinia";
import type { Account } from "../interfaces/Account";

export const useAccountStore = defineStore("account", {
  state: (): { accounts: Account[] } => ({
    accounts: [
      {
        id: 0,
        label: [{ text: "Тестовая метка 1" }, { text: "пример" }],
        recordType: "local",
        login: "testlogin1",
        password: "testpassword",
      },
      {
        id: 1,
        label: [{ text: "Тестовая метка 2" }],
        recordType: "ldap",
        login: "testlogin2",
        password: null,
      },
    ],
  }),
  actions: {
    addAccount() {
      const newId =
        this.accounts.length > 0
          ? this.accounts[this.accounts.length - 1].id + 1
          : 0;
      const newAccount: Account = {
        id: newId,
        label: [],
        recordType: "local",
        login: "",
        password: "",
      };
      this.accounts.push(newAccount);
    },
    updateAccount(updatedAccount: Account) {
      const accountIndex = this.accounts.findIndex(
        (account) => account.id === updatedAccount.id
      );
      if (accountIndex !== -1) {
        this.accounts[accountIndex] = updatedAccount;
      }
    },
    deleteAccount(deletedAccount: Account) {
      const accountIndex = this.accounts.findIndex(
        (account) => account.id === deletedAccount.id
      );
      if (accountIndex !== -1) {
        this.accounts.splice(accountIndex, 1);
      }
    },
  },
  persist: true,
});
