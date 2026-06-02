import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private base = '/api/users';

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.base);
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.base}/${id}`);
  }

  create(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.base, user);
  }

  update(id: number, changes: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.base}/${id}`, changes);
  }

  delete(id: number): Observable<User> {
    return this.http.delete<User>(`${this.base}/${id}`);
  }
}
