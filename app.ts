import { Component } from '@angular/core';
import { Toolsservice } from './services/tools';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  public allProducts: any;     
  public AllCategories: any;    

  constructor(public tools: Toolsservice) {
    this.allCards();           
    this.allCategories();      
  }

  allCards() {
    this.tools.getAllRooms().subscribe((data: any) => {
      this.allProducts = data;
    });
  }

  allCategories() {
    this.tools.getAllCategories().subscribe((data: any) => {
      this.AllCategories = data;
    });
  }

  filterCategories(id: any) {
    this.tools.getFilteredRooms(id).subscribe((data: any) => {
    
      this.allProducts = data.rooms; 
    });
  }
}