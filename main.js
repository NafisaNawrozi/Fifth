// main.js — dashboard logic + quotes loader
import { loadData } from './data.js';

const els = {
  totalClients: document.getElementById('total-clients'),
  totalInvoices: document.getElementById('total-invoices'),
  totalValue: document.getElementById('total-value'),
  countPaid: document.getElementById('count-paid'),
  countUnpaid: document.getElementById('count-unpaid'),
  quoteText: document.getElementById('quote-text'),
  quoteAuthor: document.getElementById('quote-author'),
  newQuoteBtn: document.getElementById('new-quote')
};

function calcDashboard(){
  const clients = loadData('fia_clients');
  const invoices = loadData('fia_invoices');

  els.totalClients.textContent = clients.le