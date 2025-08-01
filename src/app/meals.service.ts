import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MealsService {
  private typeSubject = new BehaviorSubject<string>('all');
  public type$ = this.typeSubject.asObservable();
  constructor(private Http: HttpClient) {}
  changeType(newType: string): void {
    this.typeSubject.next(newType);
  }
  getMeals(): Observable<any> {
    const type = this.typeSubject.value;
    if (type === 'all') {
      return this.Http.get(
        'https://www.themealdb.com/api/json/v1/1/search.php?s='
      );
    }
    else {
      return this.Http.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${type}`
      );
    }
  }

  getProductById(id :any):Observable<any>{
    return this.Http.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
  }
}
