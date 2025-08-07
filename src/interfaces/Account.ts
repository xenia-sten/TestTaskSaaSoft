import type { Tag } from "./Tag";

export interface Account {
  id: number;
  label: Tag[];
  recordType: "ldap" | "local";
  login: string;
  password: string | null;
}
