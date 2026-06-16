import { Component, OnInit } from '@angular/core';
import { InventoryService } from '../inventory.service';
import { Item } from '../../models/item';

@Component({
  selector: 'app-inventory-list',
  templateUrl: './inventory-list.component.html',
  styleUrls: ['./inventory-list.component.css']
})
export class InventoryListComponent implements OnInit {
  items: Item[] = [];
  filteredItems: Item[] = [];
  searchQuery = '';
  selectedCategory = '';

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.items = this.inventoryService.getItems();
    this.applyFilter();
  }

  applyFilter(): void {
    this.filteredItems = this.items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory ? item.category === this.selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }

  clearFilter(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.applyFilter();
  }
  deleteItem(id: string): void {
    this.inventoryService.deleteItem(id);
    this.loadItems();
  }
}
