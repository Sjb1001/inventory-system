import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InventoryService } from '../inventory.service';
import { Item } from '../../models/item';

@Component({
  selector: 'app-inventory-form',
  templateUrl: './inventory-form.component.html',
  styleUrls: ['./inventory-form.component.css']
})
export class InventoryFormComponent implements OnInit {
  inventoryForm: FormGroup;
  itemId: string | null = null;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.inventoryForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      imageUrl: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      quantity: ['', [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      expirationDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.itemId = this.route.snapshot.paramMap.get('id');
    if (this.itemId) {
      this.isEditMode = true;
      const existing = this.inventoryService.getItem(this.itemId);
      if (existing) {
        this.inventoryForm.patchValue(existing);
      }
    }
  }

  onSubmit(): void {
    if (this.inventoryForm.invalid) return;

    const formValue = this.inventoryForm.value;

    if (this.isEditMode && this.itemId) {
      this.inventoryService.updateItem(this.itemId, { id: this.itemId, ...formValue });
    } else {
      this.inventoryService.addItem({ id: '', ...formValue });
    }
    this.inventoryForm.reset();
    this.router.navigate(['/list']);
  }
}
