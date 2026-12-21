import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContactEnquiry, EnquiryResponse, Service } from '../../shared/models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  submitEnquiry(enquiry: ContactEnquiry): Observable<EnquiryResponse> {
    return this.http.post<EnquiryResponse>(`${this.apiUrl}/contact`, enquiry);
  }

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services`);
  }

  getEnquiries(): Observable<EnquiryResponse[]> {
    return this.http.get<EnquiryResponse[]>(`${this.apiUrl}/enquiries`);
  }
}
