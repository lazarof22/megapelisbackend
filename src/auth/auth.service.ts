import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

  private readonly adminUser = {
    username: 'admin',
    password: bcrypt.hashSync('megapelis123',10)
  }

  constructor(private jwtService: JwtService){}

  validateUser(username:string,password:string){
    if(username===this.adminUser.username && bcrypt.compareSync(password,this.adminUser.password)){
      return { username }
    }
    return null
  }

  login(user:any){
    const payload = { username: user.username }
    return {
      access_token: this.jwtService.sign(payload)
    }
  }
}