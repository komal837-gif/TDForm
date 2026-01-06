import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'TDForm';
  @ViewChild ('signUpForm') signUpForm !: NgForm

  mocArr=[
    {
      contactMode:"Email",
      id:123
    },
    {
    contactMode:"phone",
    id:124
    }
  ]

  userDetails={
    answer:"Queen of Tears",
    email:"jasmindoe@gmail.com",
    isSubscribed:"true",
    modeOfContact :"Email",
    secrectQuestion:"favourite book",
    userName:"JasminDoe"
  }


  ngOnInit():void{
    // setTimeout(()=>{
    //   console.log(this.signUpForm)
    // },0)
  }

  onSubmit(){
   if(this.signUpForm.form.valid){
      console.log(this.signUpForm)
      console.log(this.signUpForm.form.value)
      this.signUpForm.reset()
   }
  }

  patchData(){
    this.signUpForm.form.patchValue(this.userDetails)
  }

}
