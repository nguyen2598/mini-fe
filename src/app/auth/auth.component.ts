import {Component, OnChanges, OnInit} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {environment} from '../../environments/environment';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent implements OnInit {
  mediaUrl: string;

  constructor() {
    this.mediaUrl = environment.BASE_MEDIA_URL
  }
  ngOnInit(): void {
    console.log("media", this.mediaUrl)
  }

}
