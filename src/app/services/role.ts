import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  private role = 'Finance Manager';

  getRole() {
    return this.role;
  }

  setRole(role: string) {
    this.role = role;
  }
}
