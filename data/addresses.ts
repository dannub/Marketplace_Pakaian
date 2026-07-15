export type Address = {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  detail: string;
  isDefault?: boolean;
};

export const addresses: Address[] = [
  {
    id: "a-01",
    label: "Rumah",
    recipient: "Amelia Putri",
    phone: "0812-3456-7801",
    detail: "Jl. Kemang Raya No. 21, RT 03/RW 05, Kemang, Jakarta Selatan, DKI Jakarta 12730",
    isDefault: true,
  },
  {
    id: "a-02",
    label: "Kantor",
    recipient: "Amelia Putri",
    phone: "0812-3456-7801",
    detail: "Gedung Menara Rasa Lt. 8, Jl. Jenderal Sudirman Kav. 25, Jakarta Selatan, DKI Jakarta 12920",
  },
];
