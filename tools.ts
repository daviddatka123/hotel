import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Toolsservice {
  constructor(public http: HttpClient) {}

  
  getAllRooms() {
    return this.http.get("https://hotelbooking.stepprojects.ge/api/Rooms/GetAllRooms");
  }

  
  getAllCategories() {
    return this.http.get("https://hotelbooking.stepprojects.ge/api/Categories/GetAll");
  }

  
  getFilteredRooms(id: any) {
    return this.http.get(`https://hotelbooking.stepprojects.ge/api/Categories/GetCategory/${id}`);
  }
}