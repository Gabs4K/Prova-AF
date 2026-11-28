import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovimentacaoService {

  private apiUrl = 'http://localhost:3000/movimentacoes';

  constructor(private http: HttpClient) { }

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  cadastrar(movimentacao: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, movimentacao);
  }

  editar(id: string, movimentacao: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, movimentacao);
  }

  excluir(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}