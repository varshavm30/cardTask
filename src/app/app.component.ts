import { Component } from '@angular/core';
import { postData } from './shared/consts/post';
import { Ipost } from './shared/model/post';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'CARD TASK';

  postArray:Array<Ipost> = postData
}
