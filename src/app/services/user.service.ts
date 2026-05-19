import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  private api = 'http://localhost:5069/api';

  // GET USERS
  getUsers(search: string = ''): Observable<any> {
    return this.http.post(`${this.api}/users/Datatable`, {
      orderBy: 'fname',
      orderDirection: 'asc',
      pageNumber: 1,
      pageSize: 10,
      search: search,
    });
  }

  createUser(data: any): Observable<any> {
    return this.http.post(`${this.api}/user`, data);
  }

  updateUser(id: number, data: any): Observable<any> {
    return this.http.put(`${this.api}/user/${id}`, data);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.api}/user/${id}`);
  }
}
