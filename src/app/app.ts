import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgbTimepicker} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgbTimepicker],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-bootstrap-timepicker-localize-error');
}
