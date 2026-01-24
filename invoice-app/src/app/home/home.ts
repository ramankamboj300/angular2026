import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  isShow=false;
  users=["Raman","Mohit","Sahil"];
  userForm:any;
ischange=false;

constructor(private fb:FormBuilder){

  this.userForm = this.fb.group({
    name:["",Validators.required],
    mobile:["",Validators.required],
    email:["",Validators.required]
  })

}

resetform(){
  this.userForm.reset();
}
submitForm(){
  if(this.userForm.valid){
  console.log("formvalue",this.userForm.value);

  }else{
    alert("please fill the required fileds")
  }
}

  show(){
    this.isShow=true;
  }

  hide(){
    this.isShow=false;
  }

  changeclass(){
this.ischange=true;
  }
}
