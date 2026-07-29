import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  private role = 'Administrator';

  getRole() {
    return this.role;
  }

  setRole(role: string) {
    this.role = role;
  }
}
