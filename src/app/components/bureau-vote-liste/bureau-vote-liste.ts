import { Component } from '@angular/core';
import { BureauVote } from '../bureau-vote/bureau-vote';


@Component({
  imports: [BureauVote],
  selector: 'app-bureau-vote-liste',
  styleUrl: './bureau-vote-liste.scss',
  templateUrl: './bureau-vote-liste.html',
})
export class BureauVoteListe {

  pour : number = 0;
  contre : number = 0;
  abstention : number = 0;

  onVoteRecu(choix: string): void{
    if(choix==='pour') {this.pour++;}
    else if (choix ==='contre') {this.contre++;}
    else {this.abstention++;}
  }

}
