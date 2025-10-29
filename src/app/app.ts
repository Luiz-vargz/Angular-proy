import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';
import { MayusculasPipe } from './componentes/mayusculas-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLink, MayusculasPipe,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ang_proyecto');
  mensaje = "este es mi proyecto de astronomia";
  informacion = ['Luis Miguel','Proyecto astronomia','numeros comp'];
  sms = '';
  mostrar(){
    this.sms = '';
  }
  nombre = '';

}
