import axios from "axios";

// ✅ Base URLs — matched to your application.properties ports
const ACCOUNT_API     = "http://localhost:8080/api/accounts";
const TRANSACTION_API = "http://localhost:8081/api/v1/transactions";
const CUSTOMER_API    = "http://localhost:8083/api/v1/customers";
const LOAN_API        = "http://localhost:8084/api/loans";

// ===============================
// ⚙️ AXIOS INSTANCES (one per service)
// ===============================

const accountAxios     = axios.create({ baseURL: ACCOUNT_API,     headers: { "Content-Type": "application/json" } });
const transactionAxios = axios.create({ baseURL: TRANSACTION_API, headers: { "Content-Type": "application/json" } });
const customerAxios    = axios.create({ baseURL: CUSTOMER_API,    headers: { "Content-Type": "application/json" } });
const loanAxios        = axios.create({ baseURL: LOAN_API,        headers: { "Content-Type": "application/json" } });

// ✅ Global Response Interceptor — attach to each instance
const attachInterceptors = (instance, serviceName) => {
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      const status  = error.response?.status;
      const message = error.response?.data?.message || error.message;
      console.error(`[${serviceName}] Error ${status}:`, message);
      return Promise.reject(error);
    }
  );
};

attachInterceptors(accountAxios,     "Account-Service");
attachInterceptors(transactionAxios, "Transaction-Service");
attachInterceptors(customerAxios,    "Customer-Service");
attachInterceptors(loanAxios,        "Loan-Service");

// ===============================
// 👤 CUSTOMER SERVICES
// Port: 8083 | Base: /api/v1/customers
// ===============================

export const createCustomer         = (data) => customerAxios.post("", data).then(r => r.data);

export const getAllCustomers         = ()     => customerAxios.get("").then(r => r.data);

export const getCustomerById        = (id)   => customerAxios.get(`/${id}`).then(r => r.data);

export const updateCustomer         = (id, data) => customerAxios.put(`/${id}`, data).then(r => r.data);

export const deleteCustomer         = (id)   => customerAxios.delete(`/${id}`).then(r => r.data);

export const getCustomerFullProfile = (id)   => customerAxios.get(`/${id}/accounts`).then(r => r.data);

export const searchCustomerByName   = (name) => customerAxios.get("/search", { params: { name } }).then(r => r.data);

// ✅ Accounts linked to a customer — calls Account-Service, not Customer-Service
export const getAccountsByCustomer  = (customerId) =>
  accountAxios.get(`/customer/${customerId}`)
    .then(r => {
      console.log("Accounts for customer:", r.data);
      return r.data;
    })
    .catch(err => {
      console.error("getAccountsByCustomer failed:", err);
      return []; // safe fallback so UI doesn't crash
    });

// ===============================
// 💳 ACCOUNT SERVICES
// Port: 8080 | Base: /api/accounts
// ===============================

export const createAccount    = (data)          => accountAxios.post("", data).then(r => r.data);

export const getAllAccounts    = ()              => accountAxios.get("").then(r => r.data);

export const getAccountByNumber = (accNum)      => accountAxios.get(`/${accNum}`).then(r => r.data);

export const updateAccount    = (accNum, data)  => accountAxios.put(`/${accNum}`, data).then(r => r.data);

export const deleteAccount    = (accNum)        => accountAxios.delete(`/${accNum}`).then(r => r.data);

// ===============================
// 💸 TRANSACTION SERVICES
// Port: 8081 | Base: /api/v1/transactions
// ===============================

export const deposit  = (data) => transactionAxios.post("/deposit", data).then(r => r.data);

export const withdraw = (data) => transactionAxios.post("/withdraw", data).then(r => r.data);

export const transfer = (data) => transactionAxios.post("/transfer", data).then(r => r.data);

// ✅ Returns response.data consistently (fixed from original)
export const getHistory = (accNum) =>
  transactionAxios.get(`/${accNum}`)
    .then(r => {
      console.log("Transaction History:", r.data);
      return r.data; // ✅ Fixed: was returning full response before
    });

// ===============================
// 💰 LOAN SERVICES
// Port: 8084 | Base: /api/loans
// ===============================

export const createLoan  = (data) => loanAxios.post("/apply", data).then(r => r.data);

export const getAllLoans  = ()     => loanAxios.get("/all").then(r => r.data);

export const getLoanById  = (id)   => loanAxios.get(`/${id}`).then(r => r.data);

export const deleteLoan   = (id)   => loanAxios.delete(`/delete/${id}`).then(r => r.data);