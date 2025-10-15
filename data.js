// data.js — small wrapper over localStorage for keys and safe JSON parsing
export const STORAGE_KEYS = {
  CLIENTS: 'fia_clients',
  INVOICES: 'fia_invoices'
};

export function loadData(key){
  try{
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  }catch(err){
    console.error('loadData parse error', err);
    return [];
  }
}

export function saveData(key, arr){
  try{
    localStorage.setItem(key, JSON.stringify(arr));
  }catch(err){
    console.error('saveData error', err);
  }
}