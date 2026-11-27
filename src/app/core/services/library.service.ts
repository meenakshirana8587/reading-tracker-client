import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// DTO matching your .NET backend
export interface BookDto {
  id: string;
  title: string;
  author: string;
}

@Injectable({
  // This tells Angular to create exactly one Singleton instance of this service
  providedIn: 'root'
})
export class LibraryService {
  // Modern Angular uses the inject() function instead of constructor injection
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:5001/api/library'; 

  // Returns an Observable stream. We do NOT subscribe here.
  getBooks(): Observable<BookDto[]> {
    return this.http.get<BookDto[]>(this.apiUrl);
  }

  // Example of using exhaustMap for a button click action
  logSession(userBookId: string, pagesRead: number): Observable<any> {
    const payload = { pagesRead, durationInMinutes: 30, dateLogged: new Date() };
    return this.http.post(`${this.apiUrl}/${userBookId}/sessions`, payload);
  }
}