export interface Transaction {
  id: string;
  customerId: string;
  customer: string;
  date: string;
  amount: number;
  method: string;
  status: "Completed" | "Pending" | "Cancelled";
}
