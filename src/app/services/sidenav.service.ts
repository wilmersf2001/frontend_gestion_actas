import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidenavService {
  private sidenavToggleSubject = new BehaviorSubject<boolean>(false);
  public sidenavToggle$ = this.sidenavToggleSubject.asObservable();

  public toggleSidenav() {
    this.sidenavToggleSubject.next(!this.sidenavToggleSubject.value);
  }
}
