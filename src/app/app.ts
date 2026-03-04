import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Poster } from './components/poster/poster';


interface Post {
  name:string,
  img:string,
  text:string,
  time:string
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Poster],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  data: Array<Post> = [];

  async noOnInit() {
    this.data = await (await fetch('./assets/data/posts.json')).json();
  }

}
