import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { hostUrl } from '@env/environment';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class QueryService {
  private readonly httpClient = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  private get options() {
    let headers = new HttpHeaders();
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('access_token');
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
    }
    return { headers };
  }

  get(query: string, params?: { [key: string]: any }): Observable<any> {
    return this.httpClient.get(
      `${hostUrl}${query}` + (params ? '?' + _paramSerializer(params) : ''),
      this.options,
    );
  }

  post(query: string, body: any): Observable<any> {
    return this.httpClient.post(`${hostUrl}${query}`, body, this.options);
  }

  put(query: string, data: any): Observable<any> {
    return this.httpClient.put(`${hostUrl}${query}`, data, this.options);
  }

  delete(query: string, params: string): Observable<any> {
    return this.httpClient.delete(`${hostUrl}${query}/${params}`, this.options);
  }
}

function _paramSerializer(paramObject?: { [key: string]: any }) {
  if (!paramObject) {
    return '';
  }
  return Object.keys(paramObject)
    .map((key) => `${key}=${paramObject[key]}`)
    .join('&');
}
