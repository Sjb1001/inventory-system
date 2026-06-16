import { Injectable } from '@angular/core';
import { Item } from '../models/item';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private items: Item[] = [];

  constructor() {
    const saved = localStorage.getItem('items');
    this.items = saved ? JSON.parse(saved) : [];
  }

  getItems(): Item[] {
    return this.items;
  }

  getItem(id: string): Item | undefined {
    return this.items.find(i => i.id === id);
  }

  addItem(item: Item): void {
    item.id = Date.now().toString();
    this.items.push(item);
    localStorage.setItem('items', JSON.stringify(this.items));
  }

  updateItem(id: string, updated: Item): void {
    const index = this.items.findIndex(i => i.id === id);
    this.items[index] = updated;
    localStorage.setItem('items', JSON.stringify(this.items));
  }

  deleteItem(id: string): void {
    const index = this.items.findIndex(i => i.id === id);
    this.items.splice(index, 1);
    localStorage.setItem('items', JSON.stringify(this.items));
  }
}
