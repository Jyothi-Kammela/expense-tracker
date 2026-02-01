import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  // Form fields
  name = '';
  amount = 0;
  category = '';
  date = '';

  // Expense list
  expenses: any[] = [];

  ngOnInit() {
    // Auto-load when page refreshes and name already typed
    if (this.name.trim()) {
      this.loadExpenses();
    }
  }

  /* -----------------------------
     Storage helpers
  ------------------------------*/
  getStorageKey() {
    return `expenses_${this.name.trim().toLowerCase()}`;
  }

  loadExpenses() {
    if (!this.name.trim()) return;

    const data = localStorage.getItem(this.getStorageKey());
    this.expenses = data ? JSON.parse(data) : [];
  }

  saveExpenses() {
    localStorage.setItem(this.getStorageKey(), JSON.stringify(this.expenses));
  }

  /* -----------------------------
     Add Expense
  ------------------------------*/
  addExpense() {
    if (!this.name || !this.amount || !this.category || !this.date) {
      alert('Please fill all fields');
      return;
    }

    this.expenses.push({
      amount: this.amount,
      category: this.category,
      date: this.date
    });

    this.saveExpenses();

    // Reset fields (except name)
    this.amount = 0;
    this.category = '';
    this.date = '';
  }

  /* -----------------------------
     Delete single expense
  ------------------------------*/
  deleteExpense(index: number) {
    const confirmDelete = confirm('Delete this expense?');
    if (!confirmDelete) return;

    this.expenses.splice(index, 1);
    this.saveExpenses();
  }

  /* -----------------------------
     Clear ONLY this person's data
  ------------------------------*/
  clearPersonData() {
    if (!this.name.trim()) {
      alert('Please enter a name first');
      return;
    }

    const confirmClear = confirm(
      `Clear all data for "${this.name}"?`
    );

    if (!confirmClear) return;

    localStorage.removeItem(this.getStorageKey());
    this.expenses = [];
  }

  /* -----------------------------
     Calculations
  ------------------------------*/
  getTotal() {
    return this.expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );
  }

  getCategoryTotal(category: string) {
    return this.expenses
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + Number(e.amount), 0);
  }
}
