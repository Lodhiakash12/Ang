import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';

@Component({
  selector: 'app-root',
  imports: [Login,Signup],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-ng-app');
  name=""
  
  // count=0
  // getname(){
  //   console.log("Add:",10+10)
  // }
  // event(){
  //   alert("Function CLicked")
  // }
  // plus(){
  //   this.count=this.count+1
  // }
  // minus(){
  //   this.count=this.count-1
  // }
  // reset(){
  //   this.count=0
  // }
  handle(event:any){
    console.log("Event Clicked,",event.type)
  }
  hdev(event:MouseEvent){
    console.log("Event Called",event.type)
  }

  getname(event:Event){

    const name=(event.target as HTMLInputElement).value
    this.name=name


  }
  displayname=""
  showname(){
    this.displayname=this.name
  }

  getmail(value:string){
    console.log(value)

  }

  display=true

  hide(){
    this.display=false
  }
  show(){
    this.display=true
  }
  toggle(){
    this.display=!this.display

  }

  color="red"

  handlecolor(val:string){
    this.color=val
  }

  fixcl(val:string){
    this.color=val

  }


}

