import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RefreshDataService {
  private refreshData = new BehaviorSubject<boolean>(false);

  constructor() {}

  setRefreshData(value: boolean) {
    this.refreshData.next(value);
  }

  getRefreshData(): Observable<boolean> {
    return this.refreshData.asObservable();
  }
}
