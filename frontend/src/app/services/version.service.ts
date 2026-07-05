import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Version } from '../models/version';

@Injectable({
  providedIn: 'root'
})
export class VersionService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getVersion(): Observable<Version> {
    return this.http.get<Version>(`${this.apiUrl}/version`);
  }
}
