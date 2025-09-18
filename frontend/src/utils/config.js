export const apiBase = import.meta && import.meta.env && import.meta.env.MODE === 'production'
  ? 'https://clt.stpudhim.in'
  : 'http://localhost:4000';   


