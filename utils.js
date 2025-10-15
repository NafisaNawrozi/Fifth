// utils.js — reusable helpers

// generate a reasonably unique id
export function genId(){
  return `${Date.now()}-${Math.floor(Math.random()*100000)}`;
}

export function formatCurrency(value){
  const n = Number(value) || 0;
  return n.toLocaleString(undefined, {style:'currency', currency:'USD'});
}

export function findById(arr, id){
  return arr.find(x => String(x.id) === String(id));
}

export function downloadCSV(filename, rows){
  if(!rows || rows.length===0) return;
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(',')].concat(
    rows.map(r => headers.map(h => {
      const cell = r[h] == null ? '' : String(r[h]).replace(/"/g,'""');
      return `"${cell.replace(/\n/g,' ')}"`;
    }).join(','))
  ).join('\n');
  const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

export function debounce(fn, wait = 300){
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}