import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './poster.html',
  styleUrl: './poster.scss',
})
export class Poster {
  @Input() img: string = '';
  @Input() name: string = ''
  @Input() time: string = '';
  @Input() text: string = '';
}
