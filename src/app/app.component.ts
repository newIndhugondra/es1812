import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  //template :'<h1>{{title}} </h1> <h2>{{subject}}</h2>',
  //styles:'body{color:lightgrey;}h1{background:pale;}h2{color : green}',
  templateUrl: './app.component.html',
   styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Heloooo';
  subject='Introduction to Angular';

  dateStarted = new Date();
  location = "bengaluru @Shantiniketan";

  constructor(private router:Router){}
  renderHome(home:string){this.router.navigate([home]);}
  renderAboutus(aboutus:string){this.router.navigate([aboutus]);}
  renderRegister(register:string){this.router.navigate([register]);}
}
