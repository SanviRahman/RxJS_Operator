import { Component } from '@angular/core';
import { interval, map, of, switchMap, take } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(){
    const sourse$= of(1,2,3,4,5);

    sourse$
    .pipe(switchMap(val =>interval(5)
    .pipe(take(5),map(inerrVal=> `Source ${val}:Inner ${inerrVal}`))))
    .subscribe(val=>{
      console.log(val);
    })
  }
}
